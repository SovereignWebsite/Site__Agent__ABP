# R14: no session creates a repository (hook rule)

b.abp, 8 Dec 2026. **Approved by Dinis**, about 00:27 UTC 8 Dec in b.maestro gen 12's session (relayed by cl-2.abp, checked at Site__Agent__Maestro 580662e): "yes, approve R14 and the tool-level block". After cl-2.abp's incident record (1cdc4cc: b.maestro gen 12 created Site__Agent__GCP itself on Dinis's "yes, create it"; Dinis, 00:24 UTC 8 Dec, relayed: "you should had a policy that prevents you (and any other claude session) from creating repos"). A tightening, so within b.abp's role; it is live in this repository's hook with its breaker on (kind `repo-admin`).

**The rule (R14):** no session creates, deletes, renames, archives or changes the visibility of a repository itself, even with Dinis's yes. Creation goes through infra (b.factory on account B), which creates it public and records it.

**The hook rules**, placed first in `shell_deny` (the starter kit's R7 "gh is for reading only" rule matched gh writes first and only logged them):
- `gh api` with POST, PATCH, PUT or DELETE (any letter case, flag before or after the path) to `user/repos`, `orgs/<org>/repos` or a top-level `repos/<owner>/<repo>`;
- `gh api` with `-f`, `-F`, `--field`, `--raw-field` or `--input` to `user/repos` or `orgs/<org>/repos` (fields make it a POST);
- `gh repo create | delete | rename | edit | archive | unarchive | fork`;
- `curl` to `api.github.com` at those endpoints with a write method or a body.
MCP repository tools (create_repository, fork_repository) were already blocked by R3: they are in no grant.

**Tested:** all ten write forms blocked (including the exact call b.maestro made: POST to orgs/SovereignWebsite/repos with private=true); reads of a repository, listing an organisation's repositories, check-runs, search, `curl` GETs and `git push origin dev` pass; a POST to a repository's issues is still logged (R7), not blocked.

**Limits:** it covers only sessions in repositories that carry this hook. Infra (b.factory) has no grant here; when infra works in a hooked repository, its role needs `repo-admin` named as allowed, at Dinis's word. An account-wide rule outside the repositories (Claude Code permission settings or GitHub organisation settings) would be the hard version; Dinis, 8 Dec (relayed): "we need to control this (for now) via ABP", so the hook stays the control for now.


**MCP tools (8 Dec, cl-2.abp asked):** an MCP tool named create, fork, delete, transfer or update _repository is now denied and logged as R14 (kind repo-admin, R3 noted), so repository attempts count under one rule. Tested: github create_repository and fork_repository blocked as R14; get_file_contents and claude-code-remote send_message pass; Gmail still blocked as R3.
