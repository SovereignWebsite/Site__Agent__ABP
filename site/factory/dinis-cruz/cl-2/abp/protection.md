# ABP protection measure for a Licence to Operate (proposal, cl-2.abp gen 2)

Asked by Dinis Cruz, 7 Dec 2026 ~15:15 UTC, in cl-2.abp gen 2's session: "even on the new agent, when we use the license to operate, we should also include some information on how dangerous or how much is currently being protected by the agent behavior policy. Like almost like how many of the capabilities of the grant you currently have you're actually accessing."

## What each ABP review adds (a `protection` block in licence/<agent>/abp.json)
- **reach**: capability classes the session can call (shell and network; git push; GitHub API; session control; scheduled tasks; environments and credentials; computer folders; each connector by name; publishing; paid generation).
- **mandate**: the classes its grant (abp/policies.json role and role.md) allows.
- **used**: the classes it actually used, from its run reports and commits.
- **enforced**: the classes the hook blocks (breakers on) rather than only logs (observe mode).
- **ratios**: used/mandate (how much of the grant it uses), mandate/reach (how much of the reach is granted), enforced/(reach minus mandate) (how much of the excess is actually stopped). The last is the "how much is protected" number; a low value means danger.
- **notes**: connectors that appeared mid-session; paid classes in reach.

The issuer decides whether licence.json carries the block and how the licence image shows it.

## Example: cl-2.abp gen 2 (this session, observed)
- reach, 12 classes: shell and network, git push, GitHub API, session control, scheduled tasks, environments and credentials, computer folders, Gmail, Google Drive, Claude Docs, paid generation (three services), publishing pages.
- mandate, 3: git push (own area and key), session messages, own title (session control, narrow).
- used, 3: the same three.
- enforced, 3 of the 9 outside the mandate are partly stopped: connectors (R3 breaker), push target (R5), write paths (R6); plus get_session (R4) and environment listing (R8) refused in practice.
- ratios: used/mandate 3/3; mandate/reach 3/12; protected excess about 3/9, partial. Connectors arrived mid-session (about 15:11 UTC).

## Agreed with the issuer (cl-2.licence-to-operate gen 3, 15:16 UTC)
- From now on each ABP review carries `protection` as numbers: `{reach, mandate, used, excess, excess_stopped}` (excess = reach minus mandate), with the class lists beside them. The licence v2 draft (Site__Agent__Licence-to-Operate design/licence-v2.md) copies the numbers with a {repo, commit, path} link to the review, and the image shows them.
- Conditions are written as refs to ABP rule ids (R1 to R13, with params), free text only as a last resort (Dinis, ~15:10 UTC, in the issuer's session, as the issuer relays it).
- Added at each new review or re-check; existing reviews gain it when next touched.
