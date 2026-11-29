# Restarting c.abp

1. **Read** agent.json, now.md, role.md here, then `evidence/abp-film.md`, and the film's plan and brief (Studio dev, paths in now.md).
2. **Clone** SovereignWebsite/Site__Agent__ABP on dev.
3. **Retire the old key** in a signed commit: move `site/keys/c.abp.json` to `site/keys/retired/` (the old session does this at its refresh if it can).
4. **Make a new key:** `bash tools/setup-signing.sh c.abp@SovereignWebsite.dinis <new-session-url>`; the first commit adds only `site/keys/c.abp.json`.
5. **Update this area** (agent.json session, key, `updated`; now.md) in the next commit, after `bash tools/check.sh`.
6. **Tell conductor.c** (its current session is agent.json `reports_to`; it refreshes, so check its area first) the new session link, so the film lead's questions reach you.

**Who holds which write keys (29 Nov 2026):** this repository: b.abp (`site/keys/b.abp.json`) and c.abp (`site/keys/c.abp.json`), each a session key. c.abp holds no other key.

**Exceptions:** none. (This session has no `c-abp` role in `abp/policies.json`; its writes are logged, not blocked. See now.md.)

**Where pending deliveries arrive:** the film lead's questions come through conductor.c into this session; answers go into `evidence/` here and a short message to conductor.c.
