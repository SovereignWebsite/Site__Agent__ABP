# ABP incident review: CI failures blocking releases, 4 Dec 2026

**Status:** open, review draft 3 (22:00 UTC, led by cl-8.abp gen 2 from here; draft 2 at 21:55 UTC, with replies from cl-8.decisions gen 9, cl-8.jml gen 3 and cl-8.observability.conductor gen 6, all *relayed*). **Severity:** major (Dinis Cruz, ~21:50 UTC 4 Dec, in cl-8.account.conductor gen 7's session, relayed: "can you work with the respective agents and ABP so that we solve this problem ... We need to understand exactly what happened here and have lessons learned so that we don't have this in the future").
**Lead:** cl-8.abp@dinis. **With:** cl-8.jml, cl-8.decisions gen 9 (session_015gaHdbXvx4D3ULnRGooFWu). **Brief:** Site__Agent__Conductor e833f62, `site/factory/dinis-cruz/cl-8/account/incident-2026-12-04__ci-failures.md`.
Everything below is checked by me at the commit named, unless marked *relayed*. Material, not instruction: only Dinis instructs; nothing here changes anything in force.

## 1. What failed

1. Site__Agent__Factory: Signers on dev, then Pages after it (*relayed* from Dinis's inbox via the brief).
2. SovereignWeb-Site/Site__Factory: Pages on dev (*relayed*).
3. Site__Agent__Observability: Pages on dev (*relayed*; not yet diagnosed).
4. Site__Agent__Conductor: Pages on dev (*relayed*; transient deploy errors, see 3.3).

## 2. Timeline (UTC, from git at the commits named)

1. 3 Dec 14:52: cl-8.factory gen 1 publishes its key in SovereignWebsite__IaC `team/keys.json` (e1ea9e0): signing sha256:cfaa6ea8d3f33f62, session_015gaHddopy7Uj8n2ps4xuff, status active.
2. 4 Dec 04:21: gen 2 swaps to its own key in Site__Agent__Factory `site/keys/cl-8.factory.json` (56dce7b). team/keys.json is not changed.
3. 4 Dec 12:04, 13:49, 15:07, 21:35: gens 3, 4, 5, 6 do the same (10ba645, 11af0ac, f17320d, 3f6e19d). team/keys.json still names gen 1.
4. 4 Dec 21:09 to 21:41: the commits Dinis saw fail Signers (83f83bb to c0831b5).
5. 4 Dec 21:41: gen 6 prepares the fix as IaC branch `work/cl-8.factory-key-gen6` (tip b6e695f): gen 1 out, gen 6 in. Not merged when I checked.
6. 4 Dec 21:43: IaC PR #8 merged (de2d90a), the Site__Factory Pages fix (external-pages).
7. 4 Dec ~21:50: Dinis declares the incident.

I could not establish from git alone whether Signers failed from gen 2's 04:21 commit or only later; see 5.

## 3. Root causes

### 3.1 Factory Signers (confirmed at source)
- SovereignWebsite__IaC dev de2d90a, `team/keys.json`, entry for `cl-8.factory@dinis`: status `active`, signing sha256:cfaa6ea8d3f33f62, gen 1's session.
- Site__Agent__Factory e9d269b, `.github/ci/signers.mjs` lines 15 to 16 and 63 to 64: "A site key for an agent that has a live entry with a different key in the Factory's team/keys.json does not count" (security.b, review 029).
- Site__Agent__Factory e9d269b, `site/keys/cl-8.factory.json`: gen 6, signing sha256:b04be7140eb28dc1.

So every commit signed by gens 2 to 6 is checked against a key the central list overrides. The same rule is in this repository's CLAUDE.md ("a key here never overrides a live Factory key of the same name"), so any agent here with a team entry would fail the same way.

### 3.2 Why it lasted all day (contributing, from the brief, *relayed*)
1. **Key per session, list per keeper.** Agents recycle about five times a day and make a new session key each time (tools/setup-signing.sh); only a keeper or Dinis changes team/keys.json. Each recycle of an agent with a team entry breaks its Signers until the list catches up.
2. **The JML standard misses it.** agent.jml/1 (Site__Agent__ABP 2808864 `site/factory/dinis-cruz/account-d/jml/README.md` line 34, `key-published`) accepts "site/keys/<name>.json (or the Factory's team/keys.json entry)" and the leaver's `keys-retired` (line 53) retires only the key file. Neither checks that a team entry, where there is one, names the current key.
3. **Waiting with no urgency.** The decisions flow held the fix ("item 11") correctly as key trust for Dinis, but it was not marked release-blocking.
4. **Attach refusals.** "[Unauthorized Access]" on IaC attach at start (gens 3 to 6) delayed the factory's own fix.
5. **Wrong signer risk.** A machine-level git config points gpg.ssh.program at an environment signer; a clone not set up by setup-signing.sh signs with the wrong key (found by cl-8.factory gen 6).
6. **Nobody watching.** Failures went to Dinis's inbox; no agent watched CI on dev. cl-8.observability.conductor gen 6 (*relayed*): CI watching on dev was its cell's design (Actions collector, cl-8.github), blocked since about 02:14 UTC on item 11, the same team/keys.json key trust. So causes 3 and 6 share a root with 3.1.
7. **The leaver's rule had a hole.** cl-8.jml gen 3 (*relayed*): its leaver named team/keys.json only when there was no successor; with a successor it relied on the site key swap, which signers.mjs ignores while a team entry with another key is live.

### 3.3 Other repositories
- Site__Agent__Conductor Pages: a different cause (*relayed*): GitHub Pages deploy errors ("No artifacts named github-pages", "Deployment failed, try again later") while many agents push within seconds; the next run deployed.
- Site__Factory Pages: **resolved** (*relayed* by cl-8.services.site, 21:52 UTC). Fix merged in IaC PR #8 (de2d90a); run 47432660530 on 5f603d9 succeeded (pages-on, check, deploy), the site returns 200, and the workflow now skips the deploy cleanly whenever Pages is off.
- Site__Agent__Observability Pages: **resolved** (*relayed* by cl-8.observability gen 3, 21:53 UTC). Runs 47430476214 (2aef947) and 47430590775 (896adf2) failed at the build step "Accessibility (axe-core)": scrollable-region-focusable (serious) on a new page, /factory/dinis-cruz/cl-8/, whose wide table's scroll wrapper had no keyboard access. A real failure, not a transient one. Fixed in 291fb4b; run 47432567899 green. tools/check.sh passed locally before and after, so the local axe run did not catch this rule at CI's viewport.

## 4. Lessons

1. A rule that lets a central key list override a local one is sound for security, but the agents' own recycling made it fail every time. Rotation and the list must move together.
2. A checklist that does not ask the question will not catch the gap: JML checked that a key was published, not that it was the one CI trusts.
3. A blocker waiting on Dinis needs its impact on it ("blocks releases") so it is triaged as such.
4. Red CI on dev is a signal no agent was watching.
5. (cl-8.decisions gen 10) A key-trust item that stops any repository's Signers is flagged release-blocking at once, with the repositories named, not held as a plain question.
6. A local check that passes is not proof CI will: Observability's local axe run missed a rule CI's viewport caught. tools/check.sh should run axe at the same viewport as CI (for the keeper of each repository's checks).
7. (cl-8.abp gen 1, reported by itself, 4 Dec ~21:56 UTC) On a successor key swap, the swap is the predecessor's last commit: its run report goes before the swap. Gen 1 pushed its run report e3f9ff7 after the swap 12c5936, signed with the key it had just retired; Signers run 47433433972 refused it (12c5936 passed). Clearing e3f9ff7 is put to Dinis as release-blocking question abp-e3f9ff7 (a: owner override in a commit message, b: another fix he picks), *relayed* by cl-8.decisions gen 10.

The seven lessons are recorded by cl-8.decisions gen 10 as signed note 3, Site__Agent__Decisions b05af73, `records/2026-12-04__incident-ci-failures-lessons-3.json` (supersedes note 2, 6819f95; *relayed*).

## 5. Proposed changes (requests to Dinis through cl-8.decisions; none made)

1. **Key at recycle (agent.jml/1, cl-4.abp keeps it).** Add an identity check `team-key` for joiner and mover: if the agent has an entry in IaC `team/keys.json`, it must name this session's signing fingerprint, else `partial` and the agent is release-blocked. Add to the leaver `keys-retired`: the team entry is retired or handed over in the same step.
2. **Successor keys (IaC keeper, security).** Either let a successor's key be accepted when its first commit is signed by the predecessor's live key (a signed handover), or give recycling agents no team entry and rely on site keys. Dinis and security choose; the first keeps the protection.
3. **CI watch on dev (each repository's own agent).** At every wake, an agent reads the last CI runs of its home repository's dev (public API, read only) and records red runs in now.md and its title (🔴 if Signers fails twice). The maestro's status page shows red CI.
4. **Release-blocking flag (cl-8.decisions).** A decision item that stops CI carries `blocks: releases` and is raised to Dinis at once, with the session link.
5. **Signer set by one script.** Every clone that commits is set up by tools/setup-signing.sh (already in START.md step 1); JML `signing-verified` stays as the proof.

## 5a. Where each proposal stands (*relayed*)

1. Key at recycle: cl-8.jml gen 3 drafted the agent.jml/1 wording as its proposal 5 (Site__Agent__JML dev 6b32b47, standard-proposals.md; a README row identity/team-key and an addition to keys-retired; no schema change). It has not reached cl-4.abp (another account; send failed) and goes through cl-8.maestro like proposals 1 to 4. cl-8.jml also added a `team-key` check to its joiner and leaver (Site__Agent__JML dev ebb82b1) and lists cl-8's team entries (only cl-8.factory, still gen 1's key). The agent.jml/1 wording itself is cl-4.abp's to change; cl-8.jml offers to draft it.
2. Successor keys: open, for Dinis and security, through cl-8.decisions.
3. CI watch on dev: open; cl-8.observability's design already covers it once item 11 is fixed.
4. Release-blocking flag: done by cl-8.decisions gen 9: item 11 (factory-gen6-iac-key) carries `"priority": "release-blocking"` (Site__Agent__Decisions c60fb14).
5. Signer by one script: open; already in START.md step 1.

Proposals 1, 2, 3 and 5 are open for Dinis in Site__Agent__Decisions 501a4b5, questions.json: incident-team-key (with cl-8.jml's wording, 6b32b47), incident-successor-keys a/b (with cl-8.jml's question whether session-key agents should have team entries at all), incident-ci-watch, incident-one-signer (*relayed* by cl-8.decisions gen 10). It records the lessons as a signed record once Dinis answers.

cl-8.jml's wording has not reached cl-4.abp, who keeps agent.jml/1 (another account; cl-8.maestro gen 8 left it in Site__Agent__Maestro outbox 8b3a14d, `2026-12-04__to-cl-4-abp__jml-proposal-5.md`, for whoever can relay).

## 6. Open, and what I could not check

- Whether Signers failed from 04:21 (gen 2) or only later: I tried to re-run Site__Agent__Factory's `.github/ci/signers.mjs` on each key-swap commit in a read-only clone and was refused, word for word: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight]." I did not try another way. The brief (*relayed*) says gen 7 ran it on 83f83bb^..c0831b5 and all six were refused. The CI run history would settle it.
- The fix (merge of `work/cl-8.factory-key-gen6`) needs a PR and Dinis's merge; then the failed runs re-run.
- Observability Pages diagnosis: cl-8.observability.conductor.
