# Initial implementation plan

Status: proposed direction. Revisit this plan as prototypes provide evidence.
The README owns the project purpose; this file records the initial work sequence
and open decisions.

## Open technical decisions

- Prefer coordinated releases over independent component versions. Package
  boundaries and publishing details remain open. Keep repository structure
  provisional until the token-to-Box/Text prototype establishes the build needs.
- Use StyleX first. Style Dictionary with JSON is the token tooling candidate.
  Neither choice is an implemented project dependency yet.
- Evaluate direct use of Base UI or React Aria for behavior. Prototype composition
  with Box and Text while preserving props, refs, events, and type inference.
  The library choice and `as`, `asChild`, or render-based API remain open.

## Implementation sequence

The sequence below sets the order of work, not the limit of the project. Inventory
the full upstream system, including its documentation and supporting assets, and
track coverage as it is ported. Any proposed omission needs an explicit decision.

1. **Port the design tokens.** Inventory Paste's tokens, aliases, categories,
   descriptions, and themes. Preserve their meaning and values in a modern token
   package. Style Dictionary with JSON is the starting candidate. Define the
   public token API and generated formats before implementation.
2. **Prove Box and Text.** Use StyleX first. Test how build-time CSS generation
   supports typed JSX style props, theme changes, responsive styles, state styles,
   and consumer builds. Preserve the API as closely as practical. If a required
   behavior cannot be supported, document the evidence before evaluating Panda CSS
   or Tailwind.
3. **Prove accessible composition.** Combine styling primitives with a behavior
   library, then build representative atomic and compound components. Verify
   keyboard behavior, focus handling, semantics, and type inference.
4. **Carry forward the full system.** Port the complete component collection,
   patterns, content, design guidelines, examples, and supporting assets. Keep
   documentation and accessibility guidance with the features they describe.
   Make deliberate updates once the foundation works.

The first implementation PR should cover the token port. It should include source
provenance, retained license notices, reproducible generation, and checks for
token and theme parity. Box, Text, and behavior-library integration follow in
separate work.

The long-term result must let people install and use the system in other projects,
find its guidance, and extend it through supported APIs. A working token package
or a few representative components completes a milestone, not the preservation
goal. Package publication and documentation hosting are still to be designed.

## Paste reference

Use Paste's `packages/paste-design-tokens`, `packages/paste-style-props`, and
`packages/paste-core/primitives/{box,text}` as the initial source references.
The full checkout is the reference for the wider preservation work; these initial
paths do not define its scope.
The current local checkout is at `/home/sitaggart/dev/opensource/paste`; this is
a reference location, not a build dependency.

Record the upstream revision when importing material. Retain the applicable
Twilio copyright and MIT license notices with imported code and content.
