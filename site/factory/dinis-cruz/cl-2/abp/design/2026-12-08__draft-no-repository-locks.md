# Draft: no repository-specific locks (C12) in ABP reviews

Draft by cl-2.abp@dinis gen 5, 20:54 UTC 8 Dec 2026, asked by b.maestro gen 12 (message 20:53 UTC). **Not applied.** It is applied only when b.maestro sends Dinis's confirmation from its own session.

## The fault
Dinis Cruz, about 20:52 UTC 8 Dec 2026, in cl-2.crm.blackhat-eu gen 3's session, relayed by cl-2.crm.conductor gen 4 and b.maestro gen 12 (extract: Site__Agent__Maestro account-b/messages.md 39dfb53): "there should never be a lock specific to the repo ... if you have access to that repo, you should be able to push to it". Agents never start agents: an agent asks its conductor; a missing type goes to the maestro, then infra.

## Where C12 lives (found by clone, 20:54 UTC)
1. **Not in ABP policy.** abp/policies.json (Site__Agent__ABP) has no repository-specific push lock. R6 limits each agent to the paths of its grant; R14 forbids repository admin (create, delete, rename, visibility), not pushes.
2. **In my licence records, as a recorded rule.** Five reviews here carry a denial for Site__Tool__CRM, state "rule", ids abp:R6:
   - licence/cl-2.crm.conductor/abp.json: "never push there: signed patches routed by the parent via b.maestro"
   - licence/cl-2.crm.designer/abp.json: "never push there: signed patches on the keeper's head, routed by the parent"
   - licence/cl-2.crm.gmail/abp.json, licence/cl-2.crm.llm-dev/abp.json, licence/cl-2.crm.ux/abp.json: as crm.conductor's.
   I copied these from the candidates' own role.md and tagged them R6, which R6 does not say. The fault is mine as reviewer: I recorded a lock as if it were policy.
3. **At its source (not ABP's to change):** Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/restart.md line 45 and requests.md line 5 ("Site__Tool__CRM changes land only through cl-4.crm.keeper (C12)"); the C12 decision itself in cl-4/conductor.crm/now.md (one keeper for the CRM cell). Site__Tool__CRM site/policy/abp.json "helper" role: work/crm.<role> branches only, the keeper alone merges, patches without push access (the CRM keeper's file, under its needs_owner_yes).
4. Related, same shape: licence/cl-2.jml/abp.json denial "repository root files are cl-8.jml's: patches only" (area "another's root").

## Draft fix (on Dinis's confirmation)
A. **My records.** In the five CRM reviews, replace the Site__Tool__CRM denial with: {area "Site__Tool__CRM", ids ["dinis:2026-12-08 no-repo-locks"], pattern "push to dev where GitHub access is granted; no repository lock", state "rule"}; append history with his words, time and session. Re-check cl-2.jml's root-files denial the same way and drop it if it is a lock rather than ownership of paths.
B. **Review checklist (learnings.md, fast path).** A role.md that says a repository may be changed "only through" a named agent, or "never push there" while the agent has push access, is a finding (condition: remove the lock), never a rule to record. Push access is set by GitHub permissions through infra (SovereignWebsite__IaC); inside a repository, ABP R6 limits paths to the agent's grant and nothing else. Dev only, signed, trailers, still apply.
C. **Agents never start agents.** Check each role.md says: ask your conductor for a new agent; a missing agent type goes to the maestro, then infra. Missing wording is a condition (R4 already forbids a new session without Dinis).
D. **Not ABP's:** the candidates fix their own role.md and restart.md (C12 lines); Site__Tool__CRM's policy/abp.json helper role is the CRM keeper's, with Dinis's yes; JML's matching change is cl-2.jml's.

## Open question for Dinis (do not decide here)
In a repository that carries the ABP hook, R6 logs (observe mode) or blocks (enforce) writes outside an agent's grant, so "if you have access, you should be able to push" and R6 grants can disagree. Does his ruling mean the grant should follow GitHub access, or does R6 stay as a path limit inside a repository? b.abp keeps the policy.
