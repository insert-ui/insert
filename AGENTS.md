# Working on Insert

## Purpose

Preserve and evolve Twilio Paste as a complete, reusable, open-source design
system so people can continue to benefit from it after Twilio retires it. This
includes all components, tokens, themes, APIs, accessibility work, patterns, design
guidelines, documentation, examples, and supporting assets.

Read [README.md](README.md) for the project direction, current status, and
implementation sequence. Keep that file as the project brief.

## Design rules

- Start with design tokens, then prove Box and Text before adding components.
  This is the order of work, not a reduction in the preservation scope.
- Track coverage against the full Paste system. Keep guidance and examples with
  the features they describe. Get agreement before omitting upstream features or
  content; make intentional API and behavior changes explicit.
- Keep semantic tokens public and palette values internal. Preserve token
  categories, aliases, descriptions, and theme relationships when porting.
- Preserve Paste's Box and Text prop APIs as closely as practical. Restrict
  token-based props to the correct category; use CSS types for other props.
- Try StyleX first. Prove the build-time CSS path in a consumer before committing
  to it. Document a concrete limitation before proposing another styling engine.
- Keep Style Dictionary with JSON as a candidate until the token format and
  generation requirements are verified.
- Use behavior libraries directly where practical. Add wrappers only when they
  provide behavior or a stable component contract beyond forwarding props.
- Build compound components primarily from atomic components. Keep a supported
  path to lower-level primitives for custom UI.
- Prefer coordinated releases. Do not recreate independent component versioning
  without an agreed need.

## Working rules

- Verify behavior in source. Use the Paste reference paths in the README, and
  record the upstream revision and license notices for imported material.
- Keep changes within the agreed milestone. Resolve routine choices from
  evidence; ask when a decision materially changes the public API or scope.
- Preserve accessibility guidance. Check semantics, keyboard use, focus behavior,
  and relevant assistive technology behavior when implementing components.
- Use plain English in documentation. Explain why in comments.
- Keep generated agent artifacts under `.ai/`. Update canonical project documents
  directly; create lasting notes only when they have reusable value.
- Keep secrets and environment files out of commits. Do not push to `main` or
  `master`. Leave PR merging, auto-merge, and merge queues to the maintainer.

## Verification

Run `bun run check` for type, lint, and format checks. Add focused proof for the
behavior changed: token and theme parity for ports, accepted and rejected prop
types for API changes, and consumer builds for generated CSS. Test accessible
behavior when adding UI. Report the result, workflow effects, and any blocked
checks or remaining gaps. Do not describe planned capabilities as implemented.
