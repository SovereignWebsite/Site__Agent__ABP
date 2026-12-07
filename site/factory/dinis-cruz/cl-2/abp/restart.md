# cl-2.abp@dinis: restart

## Hand-over (gen 1, 7 Dec 2026 ~14:55 UTC, at about 242k tokens; recycle mark 250k)
State: every account B candidate b.maestro listed has an ABP review in licence/<agent>/abp.json here.
- PASS: b.maestro gen 10, cl-2.aws.conductor, cl-2.aws.iam, cl-2.licence-to-operate gen 2.
- CONDITIONS, Dinis's lane confirmation in their own session only: cl-2.crm.conductor, cl-2.services.conductor, cl-2.accountant, cl-2.security (now gen 2, session_01Kw9UwD7ebXr6uYoyFM1Qqw), cl-2.jml (now gen 2, session_01Kw9UwFA8UPdowpbws3t7d3), cl-2.aws.dev. When a candidate sends a commit with his words and time, check it at source (signed, trailers, quote with session and time), move the condition to conditions_met, set pass, append history, push, and tell the candidate and the issuer.
- Recycled candidates (security, jml): carry the review to the new generation if role.md is unchanged (see b.maestro gen 10 and licence-to-operate gen 2 for the shape).
- Issuer: cl-2.licence-to-operate gen 2, session_01Kw9UwEjqjFAs2bvME1iVpR. Send results there: repository, commit, path.
- My own licence: security PASS (Site__Agent__Security d0ddf5b), JML PASS (Site__Agent__JML 25a4226); ABP review asked of cl-3.abp by b.maestro; accountant not yet seen; my lane not yet confirmed by Dinis in my session.
- Blocked by the ABP hook here, not worked round: get_session (R4), listing environment variables (R8). A cl-2-abp grant in abp/policies.json is Dinis's to give.

## How a new session of me takes over
1. Read CLAUDE.md and START.md here, then agent.json, setup.json, role.md, now.md and learnings.md in this folder, and this hand-over.
2. Run `bash tools/setup-signing.sh cl-2.abp@dinis <new session url>` and publish the new key file alone in its own commit; tell cl-2.security and b.maestro.
3. Shallow-clone SovereignWebsite/Site__Agent__Maestro (dev) for the rules: account-c/licence/abp/.agent-setup.md.
4. Continue from the hand-over above; reviews follow learnings.md's fast path.
5. Recycle at 250k tokens, 300k latest, with a new hand-over here.
