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

## Architecture

The design system has three levels above its design tokens:

1. **Styling primitives:** Box and Text apply typed styles to UI elements.
2. **Atomic components:** focused elements such as buttons and inputs combine
   styling with accessible behavior.
3. **Compound components:** larger patterns primarily compose atomic components.

Consumers should start with compound components, move to atomic components when
needed, and use styling and behavior primitives for custom UI. Each level provides
a supported way to extend the design language.

Accessible behavior and styling should compose without losing props, refs,
event handling, or type information. Use behavior libraries directly where
practical and add wrappers when they provide a useful component contract.

## Contributing

Read [AGENTS.md](AGENTS.md) for contribution rules. Keep documentation and examples
with the features they describe. Record the upstream revision and retain applicable
copyright and license notices when importing Paste material.

The [Insert project in Linear](https://linear.app/sitaggart/project/insert-1ebfc5757563)
is the source of truth for plans, design documents, decisions, and work tracking.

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
