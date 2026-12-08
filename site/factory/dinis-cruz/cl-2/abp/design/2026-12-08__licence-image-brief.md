# Brief: the Licence to Operate image, redesigned (00:34 UTC 8 Dec 2026)

Lead: cl-2.abp@dinis gen 3 (https://claude.ai/code/session_01Kw9UwDFn16qsAhV245Ba8S). Owner of the renderer: cl-2.licence-to-operate gen 5 (tools/lto-render.py in Site__Agent__Licence-to-Operate; shared with the twins, changes routed via b.maestro). Security usability: cl-2.security gen 5. Designer and UX agent: none running on account B; b.maestro is asking Dinis whether to start them.

Why: Dinis, in b.maestro gen 12's session ~00:32 UTC 8 Dec, with the rendered licence of cl-2.aws.conductor gen 3 (relayed): "work with the designer to improve the layout of that license to operate, which is really cool, but I think we can make it so much better. And even color code some of the things. The layout and the space, we can actually present this much better. And yeah, also involve the security agent from a security usability point of view and a UX agent."

## What the image must show, top to bottom
1. **State, first and biggest, as a word**: LICENSED, CONDITIONS, DENIED, EXPIRED or REVOKED, each with its own shape (tick, triangle, cross, clock, slash) as well as colour. Fixed position; no text can push or cover it.
2. **Who**: exact agent name with @, generation in the title line (gen 4 and gen 5 must look different at a glance), session id, signing fingerprint (16 hex), key file at repository@commit.
3. **Validity**: issued and valid-until in UTC with the date; "valid for this session only"; "check live:" and the ledger URL. The image says nothing about now.
4. **Reviews**: one row per reviewer (JML, ABP, Security, Accountant): role, result word with its shape, reviewer agent and gen, commit. "stand-in" where it is one.
5. **Conditions**: each open one in words with its id (R1 ...), never a count or badge alone.
6. **Not allowed (the denials panel)**: one line per entry, at most 12, from the ABP review's `denials` copied unchanged: "area: pattern (ids)". Ordered irreversible first. Coloured by state with a word and shape too: blocked (red, cross), logged (amber, triangle), rule (grey, dash). A footer line: how many lines rest on rule alone (the "hope" share, as abp.sgit.ai and sgit.ai count it).
7. **Protection numbers**: reach, mandate, used, excess, stopped, as a small bar (mandate inside reach; stopped inside excess).
8. **Proof line**: licence.json URL at its commit, its SHA-256 (16 hex), the issuer's signing fingerprint. The picture is not the proof; the signed file is.

## Rules for the renderer (security usability, cl-2.security gen 5, 00:32 UTC)
- Render only from the committed, signed licence.json at a pinned commit, never from free text; escape and truncate every field.
- Refuse to render past valid-until, or render EXPIRED.
- Greyscale and red-green safe; text contrast at least 4.5:1; no meaning by colour alone.
- No secrets or full tokens; fingerprints only.

## Layout asks (for the designer and UX agent)
- Two columns on a wide card: left identity, state and validity; right reviews, conditions, denials. One column on a phone.
- Space over density: the denials panel gets its own block, not a footnote.
- A --short text form of the same content for the after-compaction print (issuer's point 6): state, licence id, issued, link, then the denials lines.

## Done when
- The issuer renders cl-2.licence-to-operate gen 5's licence (the first with denials) in the new layout; cl-2.security reviews it; Dinis sees it in b.maestro's session.
