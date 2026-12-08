# b.abp: now

Updated 25 Nov 2026 19:02 UTC (`date -u`).

**Done**
- Key made and published: site/keys/b.abp.json (cbab0ea). Signing fingerprint sha256:db6ebd6c2ebbabbd.
- Area written and registered in site/factory/index.json.
- Draft policy list for account B's 22 agents on the today page, plus b.abp: [policies/policies.json](policies/policies.json). Data only, none enforced.

- Capability census from the inside (Dinis, 25 Nov): surface/index.html (ASCII map, mandate against reach), surface/census/ (JSON), surface/census-prompt.md (any platform). Brought to b.security's public form (families, risk, counts) on 25 Nov; census prompt SHA-256 a7a1fdccfc2b32ac1183065a8002fd02c5549a4d293343766b9fdc90dcbce638.

- Lab: the kit's hook against 23 probe calls (lab/2026-11-25-hook-probes.md): 17 of 20 denials held. Design brief sent via b.maestro (briefs/).

- Fix 4 (Dinis, 25 Nov): ABP hooks installed in this repository, log-only (lab/2026-11-25-fix-4-hooks-installed.md). Fixes 1 and 2 are in its policy.

- Worked example saved (Dinis, 25 Nov), without names: surface/worked-example-agent-team.md. Breakers R3 and R6 (tamper) on here; PR-1 applied. First run report: abp/runs/b-abp/2026-11-25T19-20-07Z.json (its 'sessions: 2' includes the 19:20 lab claude -p run, which logged to the same folder).

- Pages (Dinis, 25 Nov): the before and after on surface/index.html; Claude Code measured today (surface/claude-code-2026-11-25/, census/claude-code-2026-11-25.json); how to deploy (surface/deploy/). Breakers here: R3, R5, R6 (tamper), R8.

- Media rule (record 2026-11-28__media-in-vault, every agent): live here as R12 (log-only hook; abp/media-check.mjs with proposed small-picture exceptions); IaC policy block proposed in lab/2026-11-28-media-rule-proposal.md.

- 500 KB rule (reported, 29 Nov): R13 here, R14 in account B's drafts; check abp/media-check.mjs, pre-push abp/pre-push.sh (installed in this clone); scan of 141 repositories: lab/2026-11-29-files-over-500kb.md.

- **Title (8 Dec 2026 00:29 UTC):** 🟢 ▶️ adding R14 to the hook; Dinis's decisions pending (IaC preventive controls, account A's seven choices, media and size questions). Title first, per Dinis 4 Dec (relayed).
- 8 Dec: R14 (no session creates, deletes, renames or changes the visibility of a repository) live in this repository's hook, breaker on for kind repo-admin; R15 title-first rule. After cl-2.abp's incident record 1cdc4cc. Note: abp/policies.json and the hook were also changed on 3 and 4 Dec by cl-8.maestro, citing Dinis (PR-cl8-1, the cl-8-abp role); reviewed, kept.

**Open**
- Media: security.b to review the exceptions and sizes; Dinis to merge the IaC policy block; b.vault.keeper to host the register.
- Next: a SessionStart check that .claude/ and abp/ match the last commit b.abp signed (b.security's residual).
- Dinis, 25 Nov: census page, JSON and lab findings published in full ("no confidential data in there"), over b.security's ruling to seal them.
- Real Claude Code runs against the hooks: refused by this session's auto mode; Dinis to choose how.
- Most agents' homes are not named on the today page: each grant's write paths say "to confirm".
- b.suno's work may need a connector; R3 denies it until Dinis grants it.
- Next: read the ABP guidance on sovereignwebsite.ai/abp/ (Dinis asked, 25 Nov), then the hooks and run-report design, built on the PrompTugal board/abp/ work and b.security's five findings.

**Waiting on Dinis:** which policies to enforce, and in which mode (observe or block).
