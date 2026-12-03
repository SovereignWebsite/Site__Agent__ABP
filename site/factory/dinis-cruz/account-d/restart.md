# Restarting cl-4.abp

1. **Read** agent.json, now.md and role.md here, then [jml/README.md](jml/README.md) and the open decision request in `decisions/requests/`.
2. **Clone** SovereignWebsite/Site__Agent__ABP on dev.
3. **Retire the old key** in a signed commit (status `retired` in `site/keys/cl-4.abp.json`, or move it to `site/keys/retired/`); the old session does this at its leaver if it can.
4. **Make a new key:** `bash tools/setup-signing.sh cl-4.abp@dinis <new-session-url>`; the first commit adds only `site/keys/cl-4.abp.json`.
5. **Write your joiner** `jml.json` (the standard says how) and check it: `node site/factory/dinis-cruz/account-d/jml/verify.mjs site/factory/dinis-cruz/account-d/jml.json --repo .`
6. **Update this area** (agent.json session, key, `updated`; now.md) in the same commit, after `bash tools/check.sh`.
7. **Tell cl-4.maestro** (agent.json `reports_to`) the new session link.

**Keys:** this area's only key is `site/keys/cl-4.abp.json`, a session key.

**Exceptions:** this session has no `cl-4-abp` role in `abp/policies.json`; its writes are logged, not blocked, and its connector and session tools are refused (see now.md).
