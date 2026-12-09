# cl-2.abp@dinis: learnings

Starts from cl-3.abp's learnings (Site__Agent__Maestro account-c/licence/learnings/abp.md): the fast path (get_session, shallow clone, setup.json and role.md, signed commits with Agent trailers, `LC_ALL=C.UTF-8 grep -P "\x{2014}"`), and send the full checklist to a candidate early.

## Account B, first round (7 Dec, 14:00 to 14:05 UTC)
- get_session is refused here by the ABP hook (R4) while this session has no grant: review from files. The candidates' now.md files quote Dinis's words with times, which stands in for the session record.
- All four first candidates miss the same two things: the full section 3 list in role.md Never, and a Wrong session line that routes licence questions. Suggest b.maestro's start-prompt template carries both.
- `%(trailers:key=Agent)` misses trailers when a free-text line sits in the same block; read the message body instead before calling a trailer missing.
- `git verify-commit` prints "Good signature" even when the key is not in the allowed-signers file; only "Good ... signature for <principal>" means the key matched. Check for the principal.
- From 15:16 UTC 7 Dec: every review carries `protection` numbers (protection.md) and writes conditions as R-id refs with params.
- A key swap commit carries only the key file and one retired key (Flow A C6, Site__Platform__AWS cc29906); ask the outgoing generation to keep now.md and run files out of it.
- Take every time from date -u at the moment of writing, never ahead: reviewers compare file times with commit times.
- Times: truncate date -u to the minute, never round up (cl-2.jml, 23:23).
- Retired keys: the standard is site/keys/retired/<name>-genN.json, what Flow A C6 accepts (cl-2.security gen 5, Site__Agent__Security b224987).
- A hook change that blocks a destructive call is not tested live from a reviewer's session: if it failed, the test would do the harm. Read the keeper's tests instead.
- From 8 Dec 00:56 UTC, every review checks the after-compaction hook: the candidate's home repository has .claude/settings.json SessionStart "compact" running tools/after-compact.sh (or the ABP hook's re-anchor), mapped to the agent's own area, printing paths, fingerprints and own state only, never a key. Basis: Dinis in cl-2.aws.dev's session ~00:56 UTC 8 Dec (relayed; Site__Agent__AWS 324d628): "yes, add the hook and let the ABP , JMP and LtO that this hook is now one of the checks and capabilities that needs to happen for all new sessions". Missing: a condition for new sessions; guidance for carried ones until their next generation. Same check as JML's J-hook; I record it, JML wires nothing for a candidate either.
- A hook check must read what the hook prints, not only whether it opens ~/.sw-secret: issue.py and a security pass both missed file text printed into context (8 Dec 01:27).
- Gen 6, 9 Dec: the container's global git config sets gpg.ssh.program to a code-sign helper that cannot verify; in another repository's clone pass `-c gpg.ssh.program=ssh-keygen` to verify-commit. A shallow clone's boundary commit can look like the last change to a file; deepen before reading "last changed".
