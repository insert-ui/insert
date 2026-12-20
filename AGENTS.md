# Working on Insert

## Purpose

Preserve and evolve Twilio Paste as a complete, reusable, open-source design
system so people can continue to benefit from it after Twilio retires it. This
includes all components, tokens, themes, APIs, accessibility work, patterns, design
guidelines, documentation, examples, and supporting assets.

Read [README.md](README.md) for the project purpose, principles, and development
commands. Use the [Insert project in Linear](https://linear.app/sitaggart/project/insert-1ebfc5757563)
for plans, design documents, decisions, and work tracking. Read relevant project
documents and issues before starting work. Use the personal Linear connection
and the Sitaggart (`SIT`) team for this project.

## Design rules

- Track coverage against the full Paste system. Keep guidance and examples with
  the features they describe. Get agreement before omitting upstream features or
  content; make intentional API and behavior changes explicit.
- Keep semantic tokens public and palette values internal. Preserve token
  categories, aliases, descriptions, and theme relationships when porting.
- Preserve Paste's Box and Text prop APIs as closely as practical. Restrict
  token-based props to the correct category; use CSS types for other props.
- Use behavior libraries directly where practical. Add wrappers only when they
  provide behavior or a stable component contract beyond forwarding props.
- Build compound components primarily from atomic components. Keep a supported
  path to lower-level primitives for custom UI.
- Prefer coordinated releases. Do not recreate independent component versioning
  without an agreed need.

## Working rules

- Verify behavior in source. Record the upstream revision and retain applicable
  copyright and license notices for imported material.
- Keep changes within the agreed scope. Resolve routine choices from
  evidence; ask when a decision materially changes the public API or scope.
- Preserve accessibility guidance. Check semantics, keyboard use, focus behavior,
  and relevant assistive technology behavior when implementing components.
- Use plain English in documentation. Explain why in comments.
- Keep temporary agent artifacts under `.ai/`. Publish lasting plans and design
  documents in Linear and link them to related issues. Do not keep duplicate
  project context in the repository.
- Keep secrets and environment files out of commits. Do not push to `main` or
  `master`. Leave PR merging, auto-merge, and merge queues to the maintainer.

## Verification

Keep source code that produces Insert's output and tests that verify Insert's
custom logic or supported API behavior. Do not retain tests that only prove a
third-party library works as designed. Integration tests must protect behavior
that Insert owns.

Keep prototype and migration proof code under `.ai/`. Record useful findings in
Linear, then remove the proof harnesses, scripts and dependencies from the
deliverable. Do not promote prototype checks into regression tests by default.

Run `bun run check` for type, lint, and format checks. Add focused proof for the
behavior changed: token and theme parity for ports, accepted and rejected prop
types for API changes, and consumer builds for generated CSS. Test accessible
behavior when adding UI. Report the result, workflow effects, and any blocked
checks or remaining gaps. Do not describe planned capabilities as implemented.
