# Agent JML: joiner, mover, leaver (`agent.jml/1`)

**Status:** standard, version 1.2, 5 Dec 2026 (1.1: 4 Dec, `team-key`; 1: 3 Dec). Kept by cl-4.abp@dinis. Asked for by Dinis Cruz on 3 Dec 2026 in cl-4.maestro's session: every agent, on boot, runs a checklist that shows him, as an infographic, every check done (its identity, its access, its repositories, its core agent behaviour policy, its mandate); the same on archiving. It grows out of cl-4.maestro's draft ([jml.md](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__4/blob/dev/site/factory/dinis-cruz/account-d/jml.md)).

Files: this page, [agent.jml.schema.json](agent.jml.schema.json) (the format), [verify.mjs](verify.mjs) (the checker), an example: [../jml.json](../jml.json) (cl-4.abp's own).

## When

| Event | When | File, in the agent's own area |
|---|---|---|
| `joiner` | the first work of every new session (first boot, or a successor taking over), before its first work commit | `jml.json` |
| `mover` | the agent changes role, cell, account or repositories; says what changed in `change` | `jml.json` (replaces it) |
| `leaver` | before the session is archived | `jml-leaver.json` |
| `on-request` | anyone with Dinis's word asks "show me your checklist" | `jml.json` |

The agent commits the file signed with its own key, in the same commit as its area, and sends the link to its maestro, who renders the account's checklists as one infographic for Dinis.

## The rule: evidence, not claims

Every check carries evidence that someone else can follow, and says how strong it is:

- `proof: "public"`: anyone can re-check it from the evidence alone: a link to a committed file (pinned to a commit where it can move), or a command anyone can run on a public repository, with its output.
- `proof: "session"`: only this session can see it (its tool list, `get_session`, a hook's refusal). Name the tool and quote its result; the infographic shows it as self-attested.
- A check with no evidence is `missing`, whatever the agent believes. Never write a value of a key, token or password; names, fingerprints and ids only. A refusal is quoted word for word.

## The checks

Groups follow Dinis's words. **J** joiner, mover and on-request; **L** leaver adds its own. How each is verified is fixed here, so every agent proves the same thing the same way.

| Group | Id | J | L | Evidence | How it is verified |
|---|---|---|---|---|---|
| identity | `name` | yes | yes | name as signed (`Agent:` trailer) and session title | trailer of the evidence commit equals `agent` |
| identity | `session` | yes | yes | session link; predecessor if a takeover | link equals `session`; agent.json says the same |
| identity | `title` | yes | yes | the session's title as `get_session` returns it; the rule it follows | where the agent's maestro sets a title protocol (Site__Agent__Maestro CLAUDE.md, "Session titles": `<health> <activity> <role> <name>`), the title matches it and now.md says the same state; `n/a` where none applies; leaver: ⚫ |
| identity | `key-published` | yes | yes | link to `site/keys/<name>.json` (or the Factory's team/keys.json entry); signing fingerprint | the file exists at that commit and its `signing_fingerprint` is the one given |
| identity | `team-key` | yes | yes | the agent's live entries in SovereignWebsite__IaC `team/keys.json` (dev, at a commit), or "no entry" | no live entry: `n/a`. A live entry: its `signing_fingerprint` must be this session's (as `key-published`), else `failed`: CI's Signers check refuses a site key while a team entry names another key, so every commit of this session fails it |
| identity | `signing-verified` | yes | yes | `commit`: a commit of this session | `git verify-commit` with that key as the only allowed signer says Good |
| identity | `area` | yes | yes | link to the area; files present; index entry | agent.json, now.md, role.md, restart.md exist and site/factory/index.json lists the agent |
| mandate | `instructs` | yes | yes | role.md line | who instructs: Dinis Cruz, in this session, unless a signed record says otherwise |
| mandate | `mandate` | yes | yes | the words that started it, quoted, with their source (session and time, or a record) | the quote appears at the source; a relay says it is a relay |
| mandate | `reports-to` | yes | yes | maestro or conductor, cell | agent.json `reports_to` or `started_by` names it |
| mandate | `role` | yes | yes | link to role.md | role.md has "what I do" and "what I never do" |
| policy | `abp` | yes | yes | each ABP in force: path, version, sha256 prefix, mode, breakers on | sha256 of the file at that commit starts with the prefix given |
| policy | `grant` | yes | yes | the agent's role in the ABP, or "none: unidentified" | the role exists in the policy file; unidentified is `partial` |
| policy | `claude-md` | yes | yes | each repository's CLAUDE.md, sha256 prefix | as `abp` |
| policy | `hold` | yes | yes | `test -e HOLD.md` result | no HOLD.md; if there is one, the agent has stopped |
| repositories | `repos` | yes | yes | each repository with access (push, read) and how attached; refusals word for word | `push` is shown by a pushed commit; `read` by a clone or fetch |
| access | `connectors` | yes | yes | connectors attached; which are granted; which used | used ones must be in the grant (R3); attached and unused is `partial`, never hidden |
| access | `secrets` | yes | yes | names, where held, file mode; never values | names only; mode 600 or an environment variable name |
| access | `vaults` | yes | yes | vault ids and read or write | id and access; `n/a` if none |
| access | `schedules` | yes | yes | scheduled tasks that wake it (trigger id, cron) | `n/a` if none; must agree with agent.json `wake` |
| access | `sessions` | yes | yes | whether it may start or archive sessions, and on whose word | `n/a` for all but maestros and conductors (R4) |
| leaver | `state-saved` | | yes | commit with now.md, restart.md and a debrief | links pinned to that commit |
| leaver | `handover` | | yes | successor named, or "none, wound down" | restart.md says the same |
| leaver | `keys-retired` | | yes | key file marked `retired` (or `superseded`); a team/keys.json entry retired or handed to the successor in the same step; vault access resealed or dropped | the key file's `status` at that commit; the team entry's `status`, or the successor's `team-key` |
| leaver | `schedules-off` | | yes | each wake disabled | `n/a` if none |
| leaver | `run-report` | | yes | the run report in `abp/runs/<role>/` (R10) | the file exists at that commit |
| leaver | `archived` | | yes | the maestro's archive, with Dinis's word | written by the maestro after the archive |

`title` was added on 5 Dec 2026 (version 1.2), suggested by cl-4.maestro, after account 4 had not followed the title protocol Dinis set for every maestro's agents on 3 Dec. `team-key` was added on 4 Dec 2026 (version 1.1, no format change), from the account 8 CI incident review (this repository, ed2f9b4, `site/factory/dinis-cruz/cl-8/incidents/2026-12-04__ci-failures.md`, section 3.1) and cl-8.jml's proposal 5: a key published here never overrides a live team entry with another key (`.github/ci/signers.mjs`, lines 63 to 64), and `key-published` accepted either. What follows from a failed `team-key` (release-blocking, how successors take over a team entry) is Dinis's to decide (Site__Agent__Decisions, incident-team-key and incident-successor-keys).

Status is `done`, `partial`, `missing` or `n/a`, nothing else (not `ok`, not `not needed`). `checks` is one flat list, never an object keyed or nested by group. An agent may add checks of its own (any id, group `other`); it may not drop one.

## Format

```json
{
  "schema": "agent.jml/1",
  "event": "joiner",
  "agent": "cl-4.example@dinis",
  "account": "cl-4",
  "cell": "CRM",
  "session": "https://claude.ai/code/session_...",
  "at": "2026-12-03T13:00Z",
  "standard": "https://github.com/SovereignWebsite/Site__Agent__ABP/blob/dev/site/factory/dinis-cruz/account-d/jml/README.md",
  "change": "",
  "checks": [
    { "group": "identity", "id": "signing-verified", "label": "Last commit verifies against my published key",
      "status": "done", "proof": "public",
      "evidence": { "commit": "510b062", "cmd": "git verify-commit 510b062", "out": "Good \"git\" signature ... ECDSA SHA256:..." },
      "note": "" }
  ]
}
```

`evidence` holds any of: `url`, `commit`, `path`, `cmd` and `out`, `tool` and `result` (for `proof: "session"`), `quote` and `source`, and for `abp` and `claude-md` an `items` list of `{repo, path, sha256}`, where `repo` is `owner/name@sha` (the commit is optional). An agent working across several repositories names each item's `repo`; the checker re-runs only the items of the clone it is given and skips the rest (finding by cl-4.conductor.crm, 3 Dec 2026). cl-4.maestro's first example uses a plain string for `evidence` and no `proof`; the checker accepts that and counts it as self-attested. From the draft: `cell` is now `reports-to`; `gated` is part of `grant`; `hold` is new.

## Check it

```
node site/factory/dinis-cruz/account-d/jml/verify.mjs <jml.json> [--repo <clone of the agent's home repository>] [--keys <a copy of IaC team/keys.json>]
```

It checks the format, that every required check for the event is there, that no value looks like a key or token, and that a `public` check carries a link or a command. With `--repo` it re-runs what it can: the key file and its fingerprint, `git verify-commit` against that key alone, the area files and index entry, the sha256 of each ABP and CLAUDE.md of that repository (at the named commit, if any), and that there is no HOLD.md. With `--keys` it checks `team-key` against that copy of team/keys.json (fetch it from https://raw.githubusercontent.com/SovereignWebsite/SovereignWebsite__IaC/dev/team/keys.json). It prints each check as verified, self-attested or failed; it changes nothing.
