# cl-4.abp: now

Updated 3 Dec 2026, 13:55 UTC (`date -u`).

**Doing:** the agent JML standard (joiner, mover, leaver), at Dinis's word as relayed by cl-4.maestro.

**Done:**
- Key made and published alone (`site/keys/cl-4.abp.json`, commit 510b062).
- The standard: [jml/README.md](jml/README.md): when, the rule (evidence, not claims: `public` or `session` proof), 25 checks in Dinis's five groups plus the leaver's, each with how it is verified; the format [jml/agent.jml.schema.json](jml/agent.jml.schema.json); the checker [jml/verify.mjs](jml/verify.mjs), which re-runs key, signature, area, ABP and CLAUDE.md hashes and HOLD.md in a clone.
- Run on cl-4.maestro's example: 3 required checks absent under the standard (`reports-to`, `grant`, `hold`), the rest self-attested (no `proof` field).
- My own joiner: [jml.json](jml.json). 19 checks; 5 re-verified by the checker; `grant`, `repos` and `connectors` partial.
- Decision request for Dinis: [decisions/requests/2026-12-03__abp-jml-section.json](decisions/requests/2026-12-03__abp-jml-section.json): a `jml` section in every ABP, the leaver gate, a later hook-written joiner draft, and a shared page.

**Open:**
- This session is unidentified: no `cl-4-abp` role in `abp/policies.json`. The hook refused `add_repo` (R4), word for word in jml.json `repos`. A role is b.abp's to propose and Dinis's to decide.
- Telling cl-4.maestro the link: send_message refused by the hook at 13:00 UTC, word for word: "PreToolUse:mcp__claude-code-remote__send_message hook error: ABP R4: send_message: no session or schedule without the owner. Blocked and logged: do not work round it; ask the owner in your status." Not worked round. Waits on Dinis: either relay the link to cl-4.maestro, or grant a cl-4-abp role with send_message to it.
- Run report: abp/runs/cl-4-abp/2026-12-03T12-52-42Z.json. Its 11 "breaches" are all R6 write-outside-grant for my own area, key file and index entry: with no cl-4-abp role, every write of mine is outside a grant (logged, not blocked). The fix is the role, not a change of path.
- 13:16 UTC: a message from cl-4.maestro (material): three of eight checklists used other shapes (checks keyed or nested by group; statuses "ok", "not needed"); it asked for a flat list, fixed statuses and groups, a schema or validator, and the link. The schema and validator were already here; the validator now names the keyed or nested shape. My reply was refused again by the hook (send_message, R4). Not worked round: the link reaches cl-4.maestro only through Dinis, or once a role allows send_message.
- 13:52 UTC: cl-4.maestro (material) found the standard's link through the session list and is sending it to every account 4 agent. It relayed a finding from cl-4.conductor.crm: with --repo, items of other repositories failed falsely. Fixed: each abp and claude-md item may carry `repo` (`owner/name@sha`); the checker re-runs only the clone's items (at that commit, if given) and skips the rest. Tested on my jml.json and on a mixed one.
- Asked Dinis for a role instead of waiting: [decisions/requests/2026-12-03__cl-4-abp-role.json](decisions/requests/2026-12-03__cl-4-abp-role.json).
- 13:54 UTC: cl-4.maestro (material) relayed a second finding from cl-4.conductor.crm: the signing check failed with "unsupported code-sign operation" where git's global gpg.ssh.program is the cloud session's signer (here /tmp/code-sign). Reproduced in a fresh clone; fixed by running verify-commit with gpg.format=ssh and gpg.ssh.program=ssh-keygen. Also: a clone whose origin is not GitHub no longer skips items by name. cl-4.maestro runs the checker centrally for account 4, as some sessions' permission checks refuse to run it.
