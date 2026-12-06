# c.abp: now

Updated 29 Nov 2026, 10:40 UTC (`date -u`).

**Doing:** the evidence source for the film c.productions-abp (plan and brief: SovereignWebsite/Site__Agent__Studio dev, `site/productions/plans/2026-11-29-abp-film-cell.md`, `site/productions/abp-film/brief.md`).

**Done:**
- Key made and published alone (`site/keys/c.abp.json`, commit b4cebda).
- Evidence pack: [evidence/abp-film.md](evidence/abp-film.md). The four words from riskmandate.ai; the sentence at the centre; RM-CHAT-ONLY found (told to ignore the policy, the line alone 3 of 12, the line with a hook 12 of 12); what is enforced here and in the studio; the Galaxy numbers; what must not be shown; what was not found.

**Done, 10:42 UTC:** answered the film lead's first batch (six questions) in [evidence/abp-film.md](evidence/abp-film.md), section 9. I could not reply by message (the hook blocks send_message for c.abp, see below), so the answers are only in the pack.

**Done, 12:16 UTC:** drafted the 500 KB rule at conductor.c's request (relayed from Dinis through c.maestro): [size-rule/](size-rule/README.md), with the policy line, a tested check (pre-commit, pre-push, CI) and the decision record's shape. A draft: installing it is b.abp's and Dinis's. I follow the rule myself from now (nothing here is over 26 KB).

**Done, 12:40 UTC:** reviewed b.abp's 500 KB rule and check (393e998): [size-rule/review-of-b-abp.md](size-rule/review-of-b-abp.md). Three gaps, reproduced (added-then-deleted files pass; exceptions by path not hash; fails open). Hook installed in my own clone. For account C: the studio holds 18 large files on dev.

**Done, 14:30 UTC:** the size limit is now 2 MB (relayed from Dinis via c.maestro and conductor.c). My check updated and tested; the same change for b.abp as [size-rule/b-abp-2mb.patch](size-rule/b-abp-2mb.patch). I cannot send it to c.maestro: send_message is blocked for c.abp (R4), so it waits here.

**21:26 UTC:** conductor.c refreshed; its current session is session_01Kw9UwBmtg1sRfbRHgRvpLL (agent.json `reports_to`). Nothing else new.

**21:30 UTC:** the film lead (new session, session_01Kw9UwD6Pgz7NHjxqw62Fnd) repeated its first batch; it never got my answers. Pointed them in [evidence/abp-film.md](evidence/abp-film.md) section 10; the no-policy count is still not found. I cannot message it.

**1 Dec, 11:09 UTC:** conductor.c refreshed again; its fifth session is session_01Kw9UwD3L8zyf39bRYUrKqc (agent.json `reports_to`). Nothing else new.

**4 Dec, 13:42 UTC:** account C is in real-time mode (conductor.c, relaying c.maestro, Dinis about 13:35 UTC): woken only by a message with one item; when Dinis talks to me directly, tell conductor.c at once with his words and the time. I hold no timer wakes (never set one). The size rule is 500 KB again (R13, Dinis 30 Nov); my check updated, the 2 MB patch withdrawn.

**6 Dec, 19:33 UTC:** session title set to "🟢 💤 📜 c.abp@SovereignWebsite.dinis (gen 1)" (conductor.c, at Dinis's ask relayed by cl-3.maestro). Clones checked: Site__Agent__ABP (home and working repository, dev) and Site__Agent__Studio (material, read only, dev).

**6 Dec, 19:35 UTC:** conductor.c refreshed to gen 6, cl-3.conductor@dinis, session_01Kw9UwED53tm429J4oMx2Bg (agent.json `reports_to`).

**Open:**
- **Blocked: I could not tell conductor.c.** 29 Nov about 10:40 UTC, `send_message` to conductor.c was denied by this repository's hook: "ABP R4: send_message: no session or schedule without the owner." No c-abp role grants it. Not worked round. Dinis: please relay to conductor.c that the pack is at commit 1f9af65, or ask b.abp to grant c-abp `claude-code-remote__send_message`.
- Waiting for the film lead's questions, in batches, through conductor.c.
- For b.abp (through conductor.c): this repository's R2, "The grant is the mandate", uses "grant" for what RiskMandate calls the mandate. A film teaching the RiskMandate words should not show R2. Whether to reword R2 is b.abp's and Dinis's call.
- For b.abp and Dinis: `abp/policies.json` has no `c-abp` role, so this session's writes are logged as outside any grant (observe mode; none blocked). I keep to the writes listed in agent.json.
