<img src="assets/icon.svg" width="64" height="64" alt="">

# insert

A project to preserve and evolve Twilio Paste as a complete, reusable, open-source
React design system on a modern foundation.

With Twilio planning to retire Paste, Insert aims to keep the whole system
available for continued use beyond Twilio. The scope includes all components,
design tokens, themes, typed APIs, accessibility work, patterns, design guidelines,
documentation, examples, and supporting assets. This work should remain useful
to its existing users and to new people and projects.

Insert aims to make consistent, accessible UI easy to build for people and coding
agents. Semantic design tokens and strict TypeScript APIs guide each styling
decision. Paste's Box and Text APIs are the reference for that experience.

## Status

This repository currently contains the TypeScript and Bun tooling scaffold.
Design tokens and components are not implemented yet. The sections below describe
the intended direction, not available features.

## Design principles

- Carry forward the complete Paste design system. Treat components, behavior,
  accessibility, and guidance as parts of the same deliverable.
- Modernize the implementation while preserving the system's design intent and
  usability. Make changes to APIs, behavior, or coverage explicit.
- Expose semantic tokens as the public styling API. Keep palette values internal.
- Type style props by their purpose. Background colors accept background tokens;
  text colors accept text tokens. Properties such as `display` use CSS values.
- Keep Box and Text close to Paste's JSX prop APIs, including their extension path.
- Prefer a coordinated release model over independent versions for every component.
  Package boundaries and publishing details remain open. Keep repository structure
  provisional until the token-to-Box/Text prototype establishes the build needs.

## Architecture

The design system has three levels above its design tokens:

1. **Styling primitives:** Box and Text apply typed styles to UI elements.
2. **Atomic components:** focused elements such as buttons and inputs combine
   styling with accessible behavior.
3. **Compound components:** larger patterns primarily compose atomic components.

Consumers should start with compound components, move to atomic components when
needed, and use styling and behavior primitives for custom UI. Each level provides
a supported way to extend the design language.

Behavior libraries, such as Base UI or React Aria, can supply functional primitives
directly. Avoid a separate package layer that only renames or forwards their APIs.
Prototype how their behavior combines with Box and Text while preserving props,
refs, event handling, and TypeScript inference. The choice of libraries and an
`as`, `asChild`, or render-based composition API remains open.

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

## Requirements

- Bun 1.5.0, from `packageManager`
- Node.js 22.18 or later, which oxlint and oxfmt use to load their TypeScript configs

## Develop

```bash
bun install
bun run check
```

| Script                 | What it does                               |
| ---------------------- | ------------------------------------------ |
| `bun run check`        | Typecheck, lint, and check formatting      |
| `bun run typecheck`    | Typecheck with `tsc`                       |
| `bun run lint`         | Lint with oxlint                           |
| `bun run lint:fix`     | Lint and apply fixes                       |
| `bun run format`       | Format with oxfmt                          |
| `bun run format:check` | Check formatting without changing any file |

Lint and format rules come from [`@sitaggart/lint-config`](https://github.com/SiTaggart/lint-config).

## License

[MIT](LICENSE)
