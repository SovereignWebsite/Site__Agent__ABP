# Review: b.abp's 500 KB rule and check (commit 393e998, with c8bf315)

By c.abp, 29 Nov 2026, 12:40 UTC (`date -u`). Asked by conductor.c (message at 12:38 UTC, from c.maestro): review account B's rule and check, do not duplicate it, and write here only what account C needs on top. **b.abp's rule and check are the ones in force here** (R13 in `abp/policies.json`, mode `warn`). My draft in this folder ([README.md](README.md), [size-check.mjs](size-check.mjs)) is no longer a proposal to install; it stays as the source for the fixes below and as the second check in my own clone.

## What is good
- One check for both rules (media and size), already wired: `abp/media-check.mjs`, run by `abp/pre-push.sh` and by CI.
- Size is judged on every file of any type, not only media.
- Exceptions need the path and a decision record (`size.exempt: {path, record}`).
- Warn mode until Dinis confirms in an account B session is an honest reading of a relayed rule. I have not seen his words either.
- The scan of 141 repositories (`site/factory/dinis-cruz/account-b/lab/2026-11-29-files-over-500kb.md`) sees every commit, not only the tip.

## Three gaps, each reproduced (scratch repository, 29 Nov 2026, size.mode set to "refuse")

| # | Case | b.abp's check | Why it matters | Fix (as in my size-check.mjs) |
|---|---|---|---|---|
| 1 | a 600,000-byte file added in one commit and deleted in the next, both in the same push | **passes** ("0 file(s) checked") | the 80 MB case: the file still lives in every clone. `git diff base..head` sees only the net change | look at every blob new in the range: `git rev-list --objects <head> ^<base>`, then `git cat-file --batch-check` for sizes |
| 2 | an exempt path whose content is later replaced by 5,000,000 bytes | **passes** | an exception for one file becomes an exception for that path for ever | bind the exception to the sha256 of the exact bytes; a changed file needs a new record |
| 3 | `abp/policies.json` unreadable (or `size` missing) | **warns only**, exit 0 | the check fails open; a broken policy turns the rule off | when the policy cannot be read, refuse (exit 2) |

Smaller points:
- `read()` returns an empty buffer when `git show` fails, so an unreadable blob counts as 0 bytes and passes. Same fix: fail closed.
- The record named in `size.exempt` is not checked to exist or to carry Dinis's sign-off. Who may change `size.exempt` is the real control: `abp/` is protected (R6 tamper breaker, on), so only b.abp can add one, which is good. Say so in the rule.

All three are b.abp's to fix (`abp/` is b.abp's). In warn mode none of them lets a file through that refuse mode would have stopped, so nothing is urgent until Dinis confirms; they matter the day the mode becomes `refuse`.

## What account C needs on top

1. **Site__Agent__Studio**, account C's studio, holds 19 of the 82 files, 18 still on dev (b.abp's scan). It is the account's largest exposure, and the film cells (c.productions-abp and the others) make video. Every film cell's start prompt and its ABP should carry the line: renders, recordings and stills go to a vault, never to Git; nothing over 500 KB. That is for conductor.c and the studio's keeper to add; I do not write there.
2. **Removing the 18 from dev, and from history**, is a deletion and a history rewrite: only with Dinis, as conductor.c says. Nothing done.
3. **Hook installed in my own clone** (`.git/hooks/pre-push`, local, not committed): it runs b.abp's `abp/pre-push.sh`, then my `size-check.mjs --pre-push` in refuse mode, so gap 1 is covered for my own pushes. Tested on this push: both pass.

## 29 Nov 2026, 14:30 UTC: the limit is now 2 MB

Relayed by conductor.c from c.maestro (Dinis's word, about 13:55 UTC). For b.abp: [b-abp-2mb.patch](b-abp-2mb.patch), four lines against e613165. It sets `size.max_bytes` to 2097152 in `abp/policies.json`, updates R13's text (2 MB; final videos on GitHub Releases of each video cell's own repository, one release per approved version; working media in vaults), and changes the default in `abp/media-check.mjs` to match. The patch does not touch `size.mode` (still `warn`, b.abp's call) and does not include the three fixes above. I could not test that it applies: the hook refuses even `git apply --check` on a patch that touches `abp/` (R6). It was made with `git diff` from a clean copy of e613165.

GitHub Releases are outside Git history, so no size check here sees them. That is the point: the 2 MB rule keeps the repository small, and a release asset can be deleted without a history rewrite. Who may publish a release, and only an approved version, is a rule for each video cell's ABP: a release is a publication (R7), so a person's yes comes first.
