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
