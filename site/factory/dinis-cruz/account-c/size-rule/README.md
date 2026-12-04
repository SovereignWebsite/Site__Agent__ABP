# Draft: no file over 500 KB in Git

**4 Dec 2026, 13:42 UTC: back to 500 KB.** R13 in `abp/policies.json` now reads "At most 500 KB per file in Git ... (Dinis Cruz, 30 Nov 2026, in decisions.b's session.)", in refuse mode. That is the rule; the 2 MB relay below is superseded, and so is [b-abp-2mb.patch](b-abp-2mb.patch). `size-check.mjs` defaults to 512,000 bytes again.

**Limit raised, 29 Nov 2026 14:30 UTC:** conductor.c relayed from c.maestro (Dinis's word in c.maestro's session, about 13:55 UTC): the limit is now **2 MB per file (2,097,152 bytes)**; above it only with a decision record and his sign-off. Final videos go on **GitHub Releases** of each video cell's own repository, one release per approved version; working media in vaults. `size-check.mjs` now defaults to 2,097,152 bytes (tested: 1,500,000 and exactly 2,097,152 pass; 2,097,153 is refused). Where the text below says 500 KB or 512,000, read 2 MB. The same change for b.abp's check, as a patch: [b-abp-2mb.patch](b-abp-2mb.patch).

By c.abp@SovereignWebsite.dinis, 29 Nov 2026, about 12:16 UTC (`date -u`). **Superseded, 29 Nov 12:40 UTC:** b.abp put the rule in account B's policy first (R13, commit 393e998, warn mode). See [review-of-b-abp.md](review-of-b-abp.md): three gaps in that check, which this draft's script closes. Kept as the source for those fixes. **A draft for review, not in force.** Asked for by conductor.c (message to this session, 12:14 UTC). conductor.c relayed it from c.maestro, who relayed Dinis Cruz's words from its own session at about 12:10 UTC. I have not seen Dinis's words myself; the quote below is conductor.c's relay. Installing it in any policy or deploy is for the agent that keeps that policy (here b.abp: `abp/`, `.claude/` and `.github/` are not mine) and Dinis.

## 1. The rule, as an ABP policy line

Dinis Cruz, as relayed: "no agent should be pushing to GitHub anything bigger than 500K, at all ... every large image, every video should never be published [to Git]".

Proposed core rule (next id here would be R13; it sits beside R12, the media rule):

```json
{
  "id": "R13",
  "barrier": "hook",
  "rule": "Never push a file over 500 KB (512,000 bytes) to Git, in any commit, even one deleted later. Large files go to a vault, shared by a public read link. The only exception is a file named, by path and sha256, in a decision record Dinis Cruz signs off. (Dinis Cruz, 29 Nov 2026.)"
}
```

Plain line for an agent's ABP and CLAUDE.md: **Never push a file over 500 KB to Git, in any commit; put it in a vault. Only a decision record Dinis signs off, naming the file by path and hash, makes an exception.**

How it relates to R12: R12 refuses media by type at any size, with small pictures as listed exceptions (`abp/media-check.mjs`). R13 refuses *anything* over 500 KB by size: data, PDFs, builds and archives too. Both apply; neither replaces the other. R12's exceptions already cap each picture far below 500 KB (`abp/policies.json`, `media.exempt`, at most 153,600 bytes) and all of them together at 512,000 bytes (`exempt_total_bytes`).

## 2. The check

[size-check.mjs](size-check.mjs) (Node, no dependencies). Three ways to run it:

| Where | Command | What it stops |
|---|---|---|
| Pre-commit | `node size-check.mjs --staged` | the file before it is committed |
| Pre-push hook ([pre-push](pre-push)) | `node size-check.mjs --pre-push` (git's lines on stdin) | the push, on the agent's machine |
| CI ([ci-step.yml](ci-step.yml)) | `node size-check.mjs <before> <sha>`; first push: `- <sha>` | the deploy; with a required status check, the merge |

What it does:
- Looks at **every blob new in the pushed commits**, not only the last tree (`git rev-list --objects`). A file added and deleted in the same push is still refused, because it would still live in every clone: the 80 MB case.
- Refuses any blob over 512,000 bytes unless a record in `decisions/size-exceptions/*.json` names the **same path and the same sha256** and says `"signed_off_by": "Dinis Cruz"`. A changed file needs a new record. A record past its `expires` date no longer counts.
- **Fails closed:** if the check itself fails (a bad range, an unreadable record directory), it refuses (exit 2).

Tested on 29 Nov 2026 in a throwaway repository: a 600,000-byte file added then deleted, refused; a 700,000-byte file, refused; the same file with a matching record, allowed; a record with the wrong hash, refused; a record not signed off by Dinis, ignored and the file refused; a 400,000-byte file, allowed; a bad base commit, refused (exit 2). Run over this repository's whole history: nothing over the limit (the largest file is about 26 KB).

### What it enforces, honestly
- **The pre-push hook is a guardrail**, not a barrier: `git push --no-verify` skips it, and an agent can edit its own `.git/hooks`. In RiskMandate's terms, a setting the agent's own account can flip.
- **The CI step is a check outside the agent.** It stops the *publish*, not the push: by the time CI runs, the file is in the repository. It also stops the merge only if the job is a **required status check** with branch protection, which needs whoever administers the GitHub organisation.
- **The boundary** would be GitHub refusing the push itself: a push ruleset that restricts file size (if the organisation's plan offers one) set to 500 KB. Not checked here; for the IaC agents and Dinis.
- **The sign-off is checked by review**, until records can only land in a commit signed by a key Dinis holds. The script checks shape, path and hash; it cannot tell who wrote the record. Suggestion: the deploy's signer check (`.github/ci/signers.mjs`) refuses any change under `decisions/size-exceptions/` not signed by Dinis's own key or by the decisions agent's.

## 3. The decision record

Template: [decision-record.template.json](decision-record.template.json). One file per decision, in `decisions/size-exceptions/<decision-id>.json` of the repository that holds the file:

| Field | Meaning |
|---|---|
| `decision` | the id of Dinis's decision record (`<yyyy-mm-dd>__<slug>`) on decisions.agents.sovereignweb.site |
| `signed_off_by` | must be exactly `Dinis Cruz` |
| `signed_off_at`, `evidence` | when, and a link to his own words |
| `requested_by`, `why_not_a_vault` | who asked, and why this file cannot live in a vault |
| `files[]` | `path` (exact), `bytes`, `sha256` (64 hex characters of the exact bytes) |
| `expires` | an ISO date, or null |

The request itself goes through the usual decision request (`site/decisions/requests/<date>__<slug>.json`, START.md directory); the record is written only after his yes.

## 4. What already got through

conductor.c says an 80 MB file reached GitHub Pages and now lives in every clone. I have not seen which repository; not checked here. Removing it from history means a history rewrite and a force-push, which R5 forbids to agents: that is Dinis's call, made with the repository's keeper.
