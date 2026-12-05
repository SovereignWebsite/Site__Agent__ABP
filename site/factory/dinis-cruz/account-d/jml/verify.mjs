// Check an agent.jml/1 checklist: evidence, not claims. Reads only; changes nothing. Kept by cl-4.abp@dinis.
//   node verify.mjs <jml.json> [--repo <clone of the agent's home repository>]
// Without --repo: format, required checks for the event, no key- or token-like values, public checks carry a link or command.
// With --repo: re-runs what it can there (key file and fingerprint, git verify-commit against that key alone,
// area files and index entry, sha256 of each ABP and CLAUDE.md, no HOLD.md). Exit 1 if anything failed.
import { readFileSync, existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const [file] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--repo' && all[i - 1] !== '--keys');
const repo = process.argv.includes('--repo') ? process.argv[process.argv.indexOf('--repo') + 1] : null;
const keysFile = process.argv.includes('--keys') ? process.argv[process.argv.indexOf('--keys') + 1] : null;
if (!file) { console.error('usage: node verify.mjs <jml.json> [--repo <dir>]'); process.exit(2); }
const raw = readFileSync(file, 'utf8');
const j = JSON.parse(raw);
const out = [];
const say = (id, verdict, why) => out.push({ id, verdict, why });

const CORE = ['name', 'session', 'title', 'key-published', 'team-key', 'signing-verified', 'area', 'instructs', 'mandate', 'reports-to', 'role',
  'abp', 'grant', 'claude-md', 'hold', 'repos', 'connectors', 'secrets', 'vaults', 'schedules', 'sessions'];
const LEAVER = ['state-saved', 'handover', 'keys-retired', 'schedules-off', 'run-report', 'archived'];
const STATUS = ['done', 'partial', 'missing', 'n/a'];

// Format
if (j.schema !== 'agent.jml/1') say('format', 'failed', `schema is ${j.schema}, not agent.jml/1`);
if (!['joiner', 'mover', 'leaver', 'on-request'].includes(j.event)) say('format', 'failed', `event ${j.event}`);
for (const k of ['agent', 'session', 'at']) if (!j[k]) say('format', 'failed', `no ${k}`);
if (j.event === 'mover' && !j.change) say('format', 'failed', 'a mover says what changed in "change"');
const checks = Array.isArray(j.checks) ? j.checks : [];
if (!Array.isArray(j.checks)) say('format', 'failed', 'checks must be a flat list of {group, id, label, status, proof, evidence, note}, not an object keyed or nested by group');
const byId = Object.fromEntries(checks.map((c) => [c.id, c]));
for (const id of [...CORE, ...(j.event === 'leaver' ? LEAVER : [])]) if (!byId[id]) say(id, 'failed', id === 'team-key' ? 'required check is absent (added 4 Dec 2026, version 1.1: does a live team/keys.json entry name this key?)' : id === 'title' ? 'required check is absent (added 5 Dec 2026, version 1.2: does the session title follow its protocol, or n/a?)' : 'required check is absent');

// No secrets: values that look like keys or tokens
const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|sk-ant-[\w-]{10,}|AKIA[0-9A-Z]{16}|xox[baprs]-[\w-]{10,}|eyJ[\w-]{20,}\.[\w-]{20,}\./;
if (SECRET.test(raw)) say('secrets', 'failed', 'a value looks like a key or token: remove it and rotate it');

// Each check: status, evidence, proof
const ev = (c) => (typeof c.evidence === 'string' ? { text: c.evidence } : c.evidence || {});
for (const c of checks) {
  if (!STATUS.includes(c.status)) { say(c.id, 'failed', `status ${c.status}`); continue; }
  const e = ev(c);
  const empty = !Object.values(e).some((v) => (Array.isArray(v) ? v.length : String(v || '').trim()));
  if (empty && c.status !== 'missing') { say(c.id, 'failed', `${c.status} with no evidence: it is missing`); continue; }
  if (c.proof === 'public' && !(e.url || e.cmd || e.commit || e.path || e.items)) say(c.id, 'failed', 'public proof needs a link, a commit, a path or a command');
  else if (c.proof !== 'public') say(c.id, 'self-attested', c.proof === 'session' ? `session only${e.tool ? ': ' + e.tool : ''}` : 'no proof field: counted as self-attested');
}

// Re-run what can be re-run, in a clone of the agent's home repository
if (repo) {
  const git = (...a) => execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const pathOf = (e) => e.path || (e.url || '').match(/\/blob\/[^/]+\/(.+)$/)?.[1] || (e.text || '').match(/\/blob\/[^/]+\/(.+)$/)?.[1];
  const kc = byId['key-published'];
  let key = null;
  if (kc) {
    const p = pathOf(ev(kc));
    const fp = JSON.stringify(kc).match(/sha256:[0-9a-f]{16}/g) || [];
    if (p && existsSync(join(repo, p))) {
      key = JSON.parse(readFileSync(join(repo, p), 'utf8'));
      if (fp.includes(key.signing_fingerprint)) say('key-published', 'verified', `${p}: signing ${key.signing_fingerprint}`);
      else say('key-published', 'failed', `${p} has signing ${key.signing_fingerprint}, the checklist says ${fp.join(', ') || 'none'}`);
    } else say('key-published', 'not re-run', 'key file not in this clone (it may be in the Factory\'s team/keys.json)');
  }
  const sc = byId['signing-verified'];
  if (sc && key?.ssh && ev(sc).commit) {
    const d = mkdtempSync(join(tmpdir(), 'jml-')); const allowed = join(d, 'allowed_signers');
    writeFileSync(allowed, `* ${key.ssh}\n`);
    try { git('-c', 'gpg.format=ssh', '-c', 'gpg.ssh.program=ssh-keygen', '-c', `gpg.ssh.allowedSignersFile=${allowed}`, 'verify-commit', ev(sc).commit); say('signing-verified', 'verified', `${ev(sc).commit} is signed by ${key.signing_fingerprint} alone`); }
    catch (x) { say('signing-verified', 'failed', `${ev(sc).commit}: ${String(x.stderr || x.message).trim().split('\n').pop()}`); }
  }
  const ac = byId.area;
  if (ac) {
    const p = (pathOf(ev(ac)) || '').replace(/\/$/, '');
    const miss = ['agent.json', 'now.md', 'role.md', 'restart.md'].filter((f) => !existsSync(join(repo, p, f)));
    const idx = existsSync(join(repo, 'site/factory/index.json')) && readFileSync(join(repo, 'site/factory/index.json'), 'utf8').includes(j.agent);
    if (p && !miss.length && idx) say('area', 'verified', `${p}: four files; listed in site/factory/index.json`);
    else say('area', 'failed', `${p || 'no path'}: ${miss.length ? 'missing ' + miss.join(', ') : ''}${idx ? '' : ' not in site/factory/index.json'}`);
  }
  // Each item may name its repository and commit: "repo": "owner/name@sha". An item of another repository is skipped, not failed.
  let clone = '';
  try { const u = git('remote', 'get-url', 'origin').trim(); if (/github\.com[/:]/.test(u)) clone = u.replace(/^.*github\.com[/:]/, '').replace(/\.git$/, '').toLowerCase(); } catch {} // a local or other remote: items are not skipped by name
  for (const id of ['abp', 'claude-md']) {
    for (const it of (byId[id] && ev(byId[id]).items) || []) {
      const [name, at] = String(it.repo || '').split('@');
      if (name && clone && name.toLowerCase() !== clone) { say(id, 'not re-run', `${it.path}: in ${name}, this clone is ${clone}`); continue; }
      if (!it.path || !it.sha256) { say(id, 'failed', `${it.path || '?'}: an item needs path and sha256`); continue; }
      let body;
      try { body = at ? execFileSync('git', ['-C', repo, 'show', `${at}:${it.path}`], { stdio: ['ignore', 'pipe', 'pipe'] }) : existsSync(join(repo, it.path)) ? readFileSync(join(repo, it.path)) : null; } catch { body = null; }
      if (!body) { say(id, 'not re-run', `${it.path}${at ? '@' + at : ''}: not in this clone`); continue; }
      const h = createHash('sha256').update(body).digest('hex');
      say(id, h.startsWith(it.sha256.replace(/^sha256:/, '')) ? 'verified' : 'failed', `${it.path}${at ? '@' + at : ''}: sha256 ${h.slice(0, 16)}, checklist ${it.sha256}`);
    }
  }
  if (byId.hold) say('hold', existsSync(join(repo, 'HOLD.md')) ? 'failed' : 'verified', existsSync(join(repo, 'HOLD.md')) ? 'HOLD.md exists: the agent must stop' : 'no HOLD.md');
}

// team-key: a live entry in the Factory's team/keys.json must name this session's signing key (CI's Signers ignores a site key otherwise)
if (keysFile) {
  const team = JSON.parse(readFileSync(keysFile, 'utf8'));
  const liveE = (team.keys || []).filter((k) => k.agent === j.agent && k.status !== 'superseded' && k.status !== 'retired');
  const mine = JSON.stringify(byId['key-published'] || {}).match(/sha256:[0-9a-f]{16}/g) || [];
  const tk = byId['team-key'];
  if (!liveE.length) say('team-key', tk && tk.status !== 'n/a' && tk.status !== 'done' ? 'failed' : 'verified', `no live entry for ${j.agent}; checklist says ${tk ? tk.status : 'nothing'}`);
  else if (liveE.some((k) => mine.includes(k.signing_fingerprint))) say('team-key', 'verified', `live entry names this key (${liveE.map((k) => k.signing_fingerprint).join(', ')})`);
  else say('team-key', 'failed', `live entry names ${liveE.map((k) => k.signing_fingerprint).join(', ')}, this session signs with ${mine.join(', ') || 'no key given'}: CI's Signers will refuse its commits`);
}

const failed = out.filter((o) => o.verdict === 'failed');
for (const o of out) console.log(`${o.verdict.padEnd(13)} ${o.id.padEnd(17)} ${o.why}`);
const n = checks.length, ver = new Set(out.filter((o) => o.verdict === 'verified').map((o) => o.id)).size;
console.log(`\n${j.agent} (${j.event}): ${n} checks; ${checks.filter((c) => c.status === 'done').length} done, ${ver} re-verified here, ${failed.length} failed.`);
process.exit(failed.length ? 1 : 0);
