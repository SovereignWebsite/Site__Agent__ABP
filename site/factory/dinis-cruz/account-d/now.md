# cl-4.abp: now

Updated 3 Dec 2026, 13:00 UTC (`date -u`).

**Doing:** the agent JML standard (joiner, mover, leaver), at Dinis's word as relayed by cl-4.maestro.

**Done:**
- Key made and published alone (`site/keys/cl-4.abp.json`, commit 510b062).
- The standard: [jml/README.md](jml/README.md): when, the rule (evidence, not claims: `public` or `session` proof), 25 checks in Dinis's five groups plus the leaver's, each with how it is verified; the format [jml/agent.jml.schema.json](jml/agent.jml.schema.json); the checker [jml/verify.mjs](jml/verify.mjs), which re-runs key, signature, area, ABP and CLAUDE.md hashes and HOLD.md in a clone.
- Run on cl-4.maestro's example: 3 required checks absent under the standard (`reports-to`, `grant`, `hold`), the rest self-attested (no `proof` field).
- My own joiner: [jml.json](jml.json). 19 checks; 5 re-verified by the checker; `grant`, `repos` and `connectors` partial.
- Decision request for Dinis: [decisions/requests/2026-12-03__abp-jml-section.json](decisions/requests/2026-12-03__abp-jml-section.json): a `jml` section in every ABP, the leaver gate, a later hook-written joiner draft, and a shared page.

**Open:**
- This session is unidentified: no `cl-4-abp` role in `abp/policies.json`. The hook refused `add_repo` (R4), word for word in jml.json `repos`. A role is b.abp's to propose and Dinis's to decide.
- Telling cl-4.maestro the link: see the next line.
