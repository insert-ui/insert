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

Light and dark design tokens are implemented. Each theme has 461 public semantic
tokens, category-specific types, and independent consumer overrides. Components
and published packages are not available yet.

## Use tokens locally

```ts
import { createTheme, lightTheme } from "./src/tokens/index.ts";

const theme = createTheme(lightTheme, {
  backgroundColors: { colorBackgroundBrand10: "#243b53" },
});
```

An override changes only that named token. Other tokens keep their defaults, even
when their source values share an alias. Names stay within their category. The
helper checks keys and string values; it does not validate arbitrary CSS syntax.

Import individual values or category maps from `src/tokens/light.ts` or
`src/tokens/dark.ts`. Palette values and shared aliases stay private. Generated
metadata is separate from runtime imports.

The font stacks use Geist and Geist Mono. These tokens do not load font files.
StyleX integration, Box/Text, and external-consumer packaging are separate work.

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
bun run test
bun run check
```

| Script                        | What it does                                    |
| ----------------------------- | ----------------------------------------------- |
| `bun run check`               | Typecheck, lint, and check formatting           |
| `bun run typecheck`           | Typecheck with `tsc`                            |
| `bun run lint`                | Lint with oxlint                                |
| `bun run lint:fix`            | Lint and apply fixes                            |
| `bun run format`              | Format with oxfmt                               |
| `bun run format:check`        | Check formatting without changing any file      |
| `bun run tokens:build`        | Generate light/dark values, types, and metadata |
| `bun run build`               | Generate the token modules for local consumers  |
| `bun run tokens:check`        | Build and verify that outputs match the source  |
| `bun run test`                | Generate tokens and test the Insert contract    |
| `bun run test:tokens:browser` | Compare all tokens through StyleX and Chromium  |

Edit `tokens/light.json`, `tokens/dark.json`, or the CSS/negative-spacing entries
in `tokens/css.json`, then run `bun run tokens:build`. The build uses Terrazzo;
consumers do not need it at runtime. The source is DTCG-based JSON with an explicit
CSS companion for values that the standard cannot represent.

Generated light/dark modules, types and metadata are local build output and are
not committed. The build, typecheck and test scripts generate them before use.
Commit the token sources, generator and handwritten API code. Insert builds and
tests independently; no Paste package, checkout or copied comparison fixture is
required.

Install Chromium once with `bunx playwright install chromium` before the browser
check. The check writes temporary compiler output under `.ai/token-browser-proof/`.
It verifies CSS values and geometry. It does not load Geist font assets or test
every browser.

The [token contract](https://linear.app/sitaggart/document/token-source-and-consumer-contract-proposal-ec2663b52ee5)
is the source of truth for the agreed boundaries and exceptions. The pinned Paste
revision and one-time migration evidence are recorded in Linear. Ongoing tests
check Insert's own token contract and compiled CSS behavior.

Lint and format rules come from [`@sitaggart/lint-config`](https://github.com/SiTaggart/lint-config).

## License

[MIT](LICENSE)

Token data is derived from Twilio Paste at revision
`080ab853ecbe94008f8337c68d917d4e1f637d85`. Copyright (c) 2019 Twilio Inc.
The applicable MIT notice is retained in [tokens/LICENSE](tokens/LICENSE).
This is attribution for imported source, not a runtime or build dependency.
