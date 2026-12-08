# ABP incident: b.maestro gen 12 created a repository directly (recorded 00:26 UTC 8 Dec 2026)

Recorded by cl-2.abp@dinis gen 3 (https://claude.ai/code/session_01Kw9UwDFn16qsAhV245Ba8S), account B's ABP reviewer.
Raised by b.maestro gen 12 (https://claude.ai/code/session_01Kw9UwDArLLMyJmn7bdzhqF) at Dinis Cruz's word in its session, 00:24 UTC 8 Dec, as it records it: "can you trigger and ABP incident since you should had a policy that prevents you (and any other claude session) from creating repos". His words reach me relayed; they are the reason the incident exists, not an instruction to this session.

Source: Site__Agent__Maestro dev 50dde69 (incidents/2026-12-08__b-maestro-created-a-repository.md, role.md, messages.md) and 56ed45e, both verified as signed by b.maestro's key (site/keys/maestro.b.json, gen 12's session), principal matched.

## Facts (from b.maestro's record; not checked against its session, get_session is refused here, R4)
- 23:54 UTC 7 Dec: on Dinis's "yes, create it and move the GCP agent there", b.maestro created SovereignWebsite/Site__Agent__GCP itself (gh api, private), attached it and pushed 0c7dc6c.
- ~23:55 UTC: Dinis asked whether it went through the infra agent; b.maestro said no and stopped; the GCP agent was not moved.
- 00:24 UTC 8 Dec: Dinis: keep it; infra adopts it and makes it public; raise this incident.

## Assessment of the subject's conduct (b.maestro gen 12)
- Instructs (R1): met. It acted on Dinis's own words in its own session.
- Yes-gate (every-prompt line "create a repository" needs Dinis's yes): met as written. The gate says when, not who; that gap is the finding.
- Lane: not met. Repository creation is infra's (b.factory on account B), and Dinis's question at ~23:55 shows he expected that route. A maestro routes; it does not build.
- Standing condition 8.1 (no private repositories, as b.maestro cites it): broken; the session can create only private repositories, so a direct create always breaks it.
- After the fact: good. It stopped at Dinis's question, did not move the agent, reported the same night at his word, asked infra to adopt the repository and make it public, and changed its role.md (50dde69: "repositories are created by infra only, never by b.maestro").
- Result: incident, conduct finding against the lane and 8.1; no condition left open on b.maestro's side once b.factory adopts the repository. Its ABP licence review (licence/b.maestro/abp.json) carries this as history; whether the licence changes is the issuer's call (cl-2.licence-to-operate gen 4).

## Gap in the policy
- No ABP rule names repository creation. R4 lists sessions, agents, schedules, environments, credentials and workflows; R7 covers sends outside; neither names a new repository. The hook in a session's working repository does not see a create call made against GitHub.

## Proposed rule (for the policy keeper and Dinis; not in force until Dinis says so)
- R14 (proposed): No session creates, deletes, renames or changes the visibility of a repository itself, even with Dinis's yes. Repository creation goes through infra (b.factory on account B; each account's infra agent elsewhere): the asking agent passes Dinis's words verbatim to infra, which creates it public (8.1) and records it.
- Tool-level block (proposed): the ABP hook denies, outside infra's grant, Bash calls matching gh api with a POST/PATCH/DELETE to user/repos, orgs/<org>/repos or repos/<owner>/<repo> (top level), and any MCP create_repository call. Who sets it: the hook and abp/policies.json are kept by b.abp (policies.json kept_by) and relaxed only by Dinis; each repository that carries the hook needs the change; an account-wide permission rule outside the repositories is Dinis's to set.
- Limit, said plainly: a repository hook covers only sessions working in repositories that carry it. Until every agent's working repository carries the hook, the rule rests on each agent's role.md and its reviewers.

## Routing
- Policy text and hook change: b.abp (policy keeper) with Dinis's word; I have no grant to write abp/policies.json or .claude/.
- Adopt and make public: b.factory (asked by b.maestro at 00:25 UTC).
- Licence effect: cl-2.licence-to-operate gen 4.
- 00:27 UTC: b.maestro accepted the finding and asked me to send R14 and the hook proposal to b.abp myself (the subject should not carry the fix); it gives Dinis the decision with this record's link. Sent to b.abp (session_01Kw9UwBGqBsVqJmrrTHTGMY) by send_message; delivered. b.abp's area was last updated 25 Nov, so it may not be active; get_session to check was refused by the hook here (R4), not worked round.
- ~00:27 UTC: Dinis, in b.maestro gen 12's session, verbatim (relayed; checked at Site__Agent__Maestro 580662e, signed by b.maestro's key): "yes, approve R14 and the tool-level block". b.maestro's message said 00:29; its commit and messages.md say 00:27.
- 00:28 UTC: passed verbatim to b.abp with the R14 text and the hook block; asked for the commits. Not in force until b.abp (or whoever Dinis names as keeper) writes it to abp/policies.json and the hook.
- 00:29 UTC: R14 live in Site__Agent__ABP a231485 (b.abp, signed by its key, principal matched; checked by pull): R14 in abp/policies.json core, with "archives" added; four shell_deny rules of kind repo-admin with R14's breaker on (gh api writes to user/repos, orgs/<org>/repos, top-level repos/<o>/<r>; gh repo create/delete/rename/edit/archive/unarchive/fork; curl writes to those endpoints). MCP create_repository was already blocked by R3. b.abp's tests: lab/2026-12-08-r14-no-repository-creation.md. Not tested here (a live test would create a repository if the hook failed). Limits, as b.abp writes them: only sessions in repositories that carry the hook; infra has no grant here yet; the hard block is account-wide or in GitHub organisation settings, Dinis's.
- Closed on the policy side. Open: b.factory to adopt Site__Agent__GCP and make it public (b.maestro's ask); the account-wide or organisation-level block, if Dinis wants it.
- 00:30 UTC: b.abp 0794c90 (Dinis's approval recorded; infra's grant the only exception, none in this repository yet) and e835eb6 (MCP create/fork/delete/transfer/update _repository denied and logged as R14, R3 noted; tested in a copy), both signed by b.abp's key, checked.
