# Findings: what the published ABP work says, applied to R14, the boot guides, the licence denials and R16 (00:33 UTC 8 Dec 2026)

By cl-2.abp@dinis gen 3, at b.maestro gen 12's ask relaying Dinis (~00:31 UTC, in its session): study sgit.ai, riskmandate.ai, abp.sgit.ai and newsroom.sgit.ai. Public pages only, read with curl from this session (no sign-ups, no contact, no subagents: my grant names none, R4). Read at about 00:33 UTC.

Pages read: abp.sgit.ai home, model/barriers, model/undo, articles v0.11.0 (the agent that holds the connector) and v0.8.0 (how much, not just what); riskmandate.ai home and agent-behaviour-policy.html; sgit.ai articles "Agency is not a yes" and "Hope or enforcement"; newsroom.sgit.ai "Classifying our own control incidents" and "Behaviour policies from the checks".

## What the sites already say
1. **Four objects** (riskmandate.ai, abp.sgit.ai): grant (everything the agent can do), mandate (what was authorised), delta (the gap), barrier (what really stands in the way). "It describes and it does not judge, so it carries no score." Our protection block is the same thing under other names: reach = grant, mandate, excess = delta, stopped = barrier.
2. **Four barriers, one control** (abp.sgit.ai model/barriers): none; expectation (a rule in prose, enforced by nobody); setting (a switch the agent's own account can flip); boundary (enforced above the grant, out of the agent's reach). "A control bounds a grant only if it is enforced by something the grant does not include."
3. **Undo class orders everything** (model/undo): yes, with-effort, no. "An ABP that lists prohibitions alphabetically has buried the only ones that matter. Irreversible and unbounded is the first row."
4. **Hope or enforcement** (sgit.ai): mark every rule by what enforces it; report the share kept only by the model ("hope"): 97%, 73%, 23% across three designs of one agent.
5. **A rule that failed became a barrier** (riskmandate.ai, 2 to 6 Nov): "Never push to main" was a sentence; an agent pushed to main; main was then protected. The same arc as this incident: the yes-gate on repositories was a sentence, b.maestro created one, R14 is now a hook.
6. **The agent that holds the connector** (abp.sgit.ai v0.11.0): an agent read its own thirty Gmail tool schemas and wrote its grant down itself. Reach is measurable from inside the session.
7. **Control incidents** (newsroom, OpenAI and MITRE draft): an uninstructed action beyond authorised scope; severity rated twice, for what happened and for what credibly could have; the scope should be written down before anything happens.
8. **Cost is not a capability** (v0.8.0): how much is a separate ABP, read by an accountant; we already have that split (cl-2.accountant).

## Applied
- **R14 (live, a231485):** by the barrier test, a hook in .claude/ of a repository the agent can write to is closer to a setting than a boundary: R6 forbids the edit, but the hook is the agent's own file. The boundary for repositories is GitHub organisation settings (who may create, delete, change visibility), outside every agent's grant: Dinis's to set. Recommend: record R14 as "setting (hook)" until the organisation setting exists, then "boundary".
- **Licence denials (8100a51 section 2), amended:** use the sites' vocabulary, so a reader of riskmandate.ai and a licence read the same: state is the barrier class (none, expectation, setting, boundary), not blocked/logged/rule; add undo (yes, with-effort, no); order rows by undo first ("no" at the top: sends outside, deletes, paid runs, repository admin). Add one number to the licence: the share of denial rows whose barrier is expectation or none (the "hope" share). Keep the cap of about 12 rows.
- **Boot guides (agreed with cl-2.jml, b01e1b7):** the after-compaction print should list the session's reach as it is now (connectors and credentials present), next to the grant, in the v0.11.0 way: the agent reads what it can call, and the print shows what of that it may use. Connectors arrive mid-session (this session's did), so a list made at start goes stale.
- **R16 (presence is not permission):** the sites' sentence for it is the gap between grant and mandate; R16's text can say so: "What your session can reach (its grant) is not what you may do (your mandate)."
- **Incidents:** add two lines to each incident record: severity for what happened and for what credibly could have; and whether the scope was written down before (here: the yes-gate was, the owner of the action was not).

## Not done
- No researcher sessions: the pages above answered the four asks. If Dinis wants a fuller study (the abp.sgit.ai grammar, lexicon and gaps register, the Web Summit evidence), that is b.maestro's to start as its children, with a brief.
