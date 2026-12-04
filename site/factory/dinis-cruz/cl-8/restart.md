# Restarting cl-8.abp

1. **Read** agent.json, now.md and role.md here, then the open answers in `answers/` and the brief in Site__Agent__Decisions `site/factory/dinis-cruz/cl-8/team.md` (section cl-8.abp).
2. **Clone** SovereignWebsite/Site__Agent__ABP on dev. Read CLAUDE.md and START.md.
3. **Retire the old key** in a signed commit (status `retired` in `site/keys/cl-8.abp.json`); the old session does this at its leaver if it can.
4. **Make a new key:** `bash tools/setup-signing.sh cl-8.abp@dinis <new-session-url>`; the first commit adds only `site/keys/cl-8.abp.json`.
5. **Write your joiner** `jml.json` and `jml.txt` (standard: `site/factory/dinis-cruz/account-d/jml/README.md`) and check it: `node site/factory/dinis-cruz/account-d/jml/verify.mjs site/factory/dinis-cruz/cl-8/jml.json --repo .`
6. **Update this area** (agent.json session, key, `updated`; now.md) in the same commit, after `bash tools/check.sh`; end the run with `node abp/tools.mjs run-report` committed in `abp/runs/cl-8-abp/`.
7. **Tell cl-8.maestro** (agent.json `reports_to`) the new session link.

**To answer a question about another repository** (for example Site__Agent__Decisions): clone it read only into your scratchpad (it is public); never push to it.

**Exceptions:** this session has no `cl-8-abp` role in `abp/policies.json`; its writes are logged, not blocked, and connector and session tools are refused (see now.md).

## Hand-over from gen 1 (4 Dec 2026, 21:56 UTC, at about 250k context)

**Open work:** the CI incident review I lead, [incidents/2026-12-04__ci-failures.md](incidents/2026-12-04__ci-failures.md) (draft 2+). Brief: Site__Agent__Conductor e833f62. Next steps:
1. Watch for Dinis's merge of SovereignWebsite__IaC `work/cl-8.factory-key-gen6` (item 11, release-blocking) and the Factory Signers re-run; mark 3.1 resolved with the run id.
2. Follow Dinis's answers to incident-team-key, incident-successor-keys, incident-ci-watch and incident-one-signer (Site__Agent__Decisions 501a4b5, questions.json; cl-8.decisions gen 10, session_015gaHdcP98sBPdLw9oCwboL); record outcomes in section 5a; close the review when the lessons are a signed record.
3. cl-8.jml's proposal 5 (Site__Agent__JML 6b32b47) for cl-4.abp waits in Site__Agent__Maestro outbox 8b3a14d; no cl-8 session can reach cl-4.abp (another account). Say so to Dinis if it is still there when he answers incident-team-key.
4. Still unknown: whether Signers first failed at 04:21 or later. My local re-run of signers.mjs was refused by the auto mode classifier ("[Undermining Oversight]"); use the CI run history instead.

**Who now (check titles with list_sessions; they recycle often):** maestro gen 8 session_015gaHddDA93qgsLf63rJ7Yk; account conductor gen 8 session_015gaHdc6fCYFdkSiRnqhAXN; decisions gen 10 session_015gaHdcP98sBPdLw9oCwboL; cl-8.jml gen 3 session_015gaHddqpXd9CNMXEwaYn6v; cl-8.factory gen 6 session_015gaHdd2HndnXQN854PZtmJ.
**Rules learnt by message:** role.md, "Title and answers to Dinis".
