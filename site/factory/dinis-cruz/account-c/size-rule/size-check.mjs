#!/usr/bin/env node
// Refuse any file over 2 MB (2,097,152 bytes) on its way to Git, unless a decision record signed off by Dinis Cruz
// names it by path and sha256. Draft by c.abp, 29 Nov 2026, from Dinis Cruz's rule as relayed by c.maestro and
// conductor.c: first "no agent should be pushing to GitHub anything bigger than 500K, at all" (~12:10 UTC), then 2 MB per file (~13:55 UTC).
//   node size-check.mjs --staged             what is staged now (a pre-commit step)
//   node size-check.mjs <base> <head>        every blob new in base..head, in EVERY commit, not only the tip (CI);
//                                            base '-' checks the whole history of head
//   node size-check.mjs --pre-push           read git's pre-push lines on stdin (a pre-push hook)
// Every commit counts: a file added and then deleted still lives in every clone, so it is refused too.
// Exceptions: JSON records in RECORDS_DIR (default decisions/size-exceptions/, or SIZE_RECORDS) of the shape in
// decision-record.template.json. A record must say "signed_off_by": "Dinis Cruz" and name the path and the exact
// sha256 of the bytes; a changed file needs a new record. The script checks the shape, path and hash; who wrote the
// record is checked by review (and by CI if records may only be changed by a signed commit from a key Dinis holds).
// Exit 0: nothing refused. Exit 1: something refused (each listed). Exit 2: the check itself failed (fail closed).
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'
const LIMIT = Number(process.env.SIZE_LIMIT_BYTES || 2097152)
const RECORDS = process.env.SIZE_RECORDS || 'decisions/size-exceptions'
const git = (a, input) => execFileSync('git', a, { maxBuffer: 1 << 30, input })
const ZERO = /^0+$/
function exceptions() {
  if (!fs.existsSync(RECORDS)) return []
  const out = []
  for (const f of fs.readdirSync(RECORDS).filter(f => f.endsWith('.json'))) {
    const r = JSON.parse(fs.readFileSync(path.join(RECORDS, f), 'utf8'))
    if (r.signed_off_by !== 'Dinis Cruz' || !r.decision || !Array.isArray(r.files)) { console.error(`size-check: ${f} is not a valid record (needs decision, signed_off_by "Dinis Cruz", files)`); continue }
    if (r.expires && Date.parse(r.expires) < Date.now()) { console.error(`size-check: ${f} expired ${r.expires}`); continue }
    for (const x of r.files) if (x.path && /^[0-9a-f]{64}$/.test(x.sha256 || '')) out.push({ ...x, record: f })
  }
  return out
}
// Blobs reachable from the new commits and not from the old: [{oid, path}]
function blobsInRange(base, head) {
  const args = ['rev-list', '--objects', head]
  if (base === '-') { /* whole history of head */ } else if (base && !ZERO.test(base)) args.push(`^${base}`); else args.push('--not', '--remotes')
  const lines = git(args).toString().split('\n').filter(Boolean).map(l => { const i = l.indexOf(' '); return i < 0 ? null : { oid: l.slice(0, i), path: l.slice(i + 1) } }).filter(Boolean)
  return lines
}
function stagedBlobs() {
  return git(['diff', '--cached', '--name-only', '-z', '--diff-filter=AM']).toString().split('\0').filter(Boolean)
    .map(p => ({ oid: git(['rev-parse', `:${p}`]).toString().trim(), path: p }))
}
function check(objs) {
  if (!objs.length) return 0
  const sizes = git(['cat-file', '--batch-check=%(objecttype) %(objectsize)'], objs.map(o => o.oid).join('\n') + '\n').toString().split('\n')
  const ex = exceptions(); let bad = 0
  objs.forEach((o, i) => {
    const [type, size] = (sizes[i] || '').split(' ')
    if (type !== 'blob' || Number(size) <= LIMIT) return
    const sha = crypto.createHash('sha256').update(git(['cat-file', 'blob', o.oid])).digest('hex')
    const hit = ex.find(x => x.path === o.path && x.sha256 === sha)
    if (hit) { console.log(`size-check: allowed ${o.path} (${size} bytes) by ${hit.record}`); return }
    bad++; console.error(`size-check: REFUSED ${o.path}: ${size} bytes > ${LIMIT} (sha256 ${sha}). Put it in a vault; an exception needs a decision record Dinis Cruz signs off.`)
  })
  return bad
}
try {
  const a = process.argv.slice(2); let bad = 0
  if (a[0] === '--staged') bad = check(stagedBlobs())
  else if (a[0] === '--pre-push') {
    for (const line of fs.readFileSync(0, 'utf8').split('\n').filter(Boolean)) {
      const [, localSha, , remoteSha] = line.split(' ')
      if (ZERO.test(localSha)) continue // a deletion pushes no content
      bad += check(blobsInRange(remoteSha, localSha))
    }
  } else if (a.length === 2) bad = check(blobsInRange(a[0], a[1]))
  else { console.error('usage: size-check.mjs --staged | --pre-push | <base> <head>'); process.exit(2) }
  if (bad) { console.error(`size-check: ${bad} file(s) over ${LIMIT} bytes refused.`); process.exit(1) }
  console.log('size-check: nothing over the limit.')
} catch (e) { console.error(`size-check: the check failed, so the push is refused: ${e.message}`); process.exit(2) }
