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
- Use behavior libraries directly where practical. Add wrappers only when they
  provide behavior or a stable component contract beyond forwarding props.
- Prefer coordinated releases. Do not recreate independent component versioning
  without an agreed need.

## Component architecture

- Use composition for customization. Build from public primitives and expose
  meaningful visual parts so consumers can style or replace them. Keep internal
  layout details private. Components own semantics, focus, keyboard behavior,
  and state coordination. Provide accessible defaults without customization.
- Preserve Paste's Box and Text styling API across all visual components and
  public parts. Support responsive values, interaction states, `className`, and
  `style`. Restrict tokens to the correct category. Use Panda's generated types
  for other CSS props. Do not maintain a separate list of missing properties.
- Forward style props under their original names. For example, pass `padding`
  through to Box. Renaming it to `spacing` can prevent Panda from detecting
  the style at the call site. Define variant and size styles with explicit
  values that Panda can extract. Use inline styles or CSS variables for
  values known only at runtime.
- Use themes for shared semantic token values. Use style props for individual
  instances. This replaces Paste's component customization registry.
- Apply defaults, variant and size styles, then consumer overrides. Merge by
  property, breakpoint, and state so an override preserves unrelated styles.
  Give explicit inline styles final precedence over Insert styles.
- Use Panda CSS and its standard build integration. Insert supplies the theme,
  conditions, utility mappings and TypeScript restrictions. Use Panda for
  extraction, merging and CSS generation. Do not add an Insert build plugin.
- Scan Insert and consumer components at build time. Exclude unrelated files
  because Panda can emit unique styles from any file it scans.
  Do not generate stylesheets at runtime or maintain a fallback engine.
  Verify server rendering and lazy navigation.
- Use the same styling rules in development and production. Preserve readable
  component and style names, source maps to original TSX, and useful diagnostics
  in development. Exclude development checks from production bundles.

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

Test rendered UI in a real browser, through what a person sees and does. Do not
add jsdom, happy-dom or component unit tests that assert on markup. Token logic,
types and generated CSS do not need a browser.

Keep prototype and migration proof code under `.ai/`. Record useful findings in
Linear, then remove the proof harnesses, scripts and dependencies from the
deliverable. Do not promote prototype checks into regression tests by default.

Run `bun run check:static` for type, lint, and format checks. Add focused proof for the
behavior changed: token and theme parity for ports, accepted and rejected prop
types for API changes, and consumer builds for generated CSS. Test accessible
behavior when adding UI. Report the result, workflow effects, and any blocked
checks or remaining gaps. Do not describe planned capabilities as implemented.
