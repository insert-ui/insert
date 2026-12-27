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
tokens, category-specific types, and independent consumer overrides. Box, Text
and the themes are in one package, `@insert-ui/react`. The API can change before 1.0.

## Install

Insert needs React 19 and Panda CSS 2. Panda reads your code at build time and
generates the CSS for the styles you use.

```bash
npm install @insert-ui/react
npm install --save-dev @pandacss/dev
```

1. Create `panda.config.ts`. Set `include` to the files that use Insert.

   ```ts
   import { defineConfig } from "@pandacss/dev";

   export default defineConfig({
     designSystem: "@insert-ui/react",
     include: ["./src/**/*.{ts,tsx}"],
   });
   ```

   Do not add Insert to `include`. The package already contains its styles.

2. Add Panda to `postcss.config.mjs`. This works for Vite, TanStack Start and Next.js.

   ```js
   export default { plugins: { "@pandacss/dev/postcss": {} } };
   ```

3. Import a global stylesheet with this layer order from the app entry.

   ```css
   @layer reset, base, tokens, recipes, utilities;
   ```

Panda writes a `styled-system/` directory during the first build. Add it to
`.gitignore`.

Panda generates one shared stylesheet. Repeated styles share rules. Lazy routes and
unused files in the scan can add rules to the initial CSS. Keep test fixtures and
unrelated apps outside the scan.

### Package entries

| Entry                                     | Use                                                        |
| ----------------------------------------- | ---------------------------------------------------------- |
| `@insert-ui/react`                        | Box, Text and their types                                  |
| `@insert-ui/react/theme`                  | `createTheme`, `lightTheme`, `darkTheme` and `themePreset` |
| `/css`, `/jsx`, `/tokens`, and the others | Panda needs these to build. Do not import them in an app.  |

Panda's raw `css` and `styled` functions are not supported. They accept values
such as `[13px]`, which Box and Text reject.

### Themes

Light is the default. Set `data-panda-theme="dark"` or `data-panda-theme="light"` on a
container to change the theme inside it.

To add a theme, override the tokens you want to change. Then pass it to `themePreset`
in `panda.config.ts`.

```ts
import { defineConfig } from "@pandacss/dev";
import { createTheme, lightTheme, themePreset } from "@insert-ui/react/theme";

const brand = createTheme(lightTheme, {
  backgroundColors: { colorBackgroundBrand10: "#243b53" },
});

export default defineConfig({
  designSystem: "@insert-ui/react",
  include: ["./src/**/*.{ts,tsx}"],
  presets: [themePreset({ brand })],
});
```

Use `data-panda-theme="brand"` to select it. Use `themePreset` instead of Panda's
`themes` option. Panda generates CSS only for listed themes, and `themePreset` adds
yours to the list without removing light and dark.

An override changes only that named token. Other tokens keep their defaults, even
when their source values share an alias. Names stay within their category.
`createTheme` checks keys and string values. It does not validate arbitrary CSS syntax.
Each added theme contains every token, so it adds to the size of the stylesheet.

Palette values and shared aliases stay private. Box and Text accept only Insert's
token names, so they reject tokens that an app adds to Panda.

The font stacks use Geist and Geist Mono. These tokens do not load font files.

## Use Box and Text

### Style a component

```tsx
import { Box, Text, type StyleProps } from "@insert-ui/react";

export function Notice() {
  const styles: StyleProps[] = [
    { padding: ["space20", "space40", null, "space60"], _hover: { opacity: 0.8 } },
    { padding: [null, null, "space50"] },
  ];

  return (
    <Box as="section" css={styles}>
      <Text as="h2">Account</Text>
      <Text as="a" href="/settings" color="colorTextLink">
        Edit settings
      </Text>
    </Box>
  );
}
```

Both components render a div by default. Box sets border-box sizing. Text
resets margin and padding and uses `colorText`, `fontSize30` and `lineHeight30`.
Use an element that conveys the meaning. Give controls an accessible name
and a visible focus indicator.

Use `as={Button}` for a component that forwards `className`, `style`, attributes
and the React 19 ref. That component owns its events and keyboard behavior.
Pass a string to `className`. Panda combines it with the generated classes.
Use an adapter for components that require a class name callback or a prop
that Panda consumes, such as `unstyled` or `css`.
Use `htmlWidth`, `htmlHeight`, `htmlTranslate` or `htmlContent` for the matching
HTML attributes. If a component needs a conflicting prop such as numeric
`size`, use an adapter that accepts a different name. Insert's `size` sets
width and height.

### Style rules

- Use full names such as `padding` and `backgroundColor`. TypeScript restricts
  design props to their semantic category, including in states and responsive
  values. Margins accept negative spacing tokens. Padding and gaps require
  nonnegative tokens. Other properties use Panda's generated CSS types. Skipping type
  checks lets Panda process raw values.
- Responsive arrays start at the base size, then 400, 1024 and 1232 px.
  A null entry skips that breakpoint. Use the `css` array to combine defaults,
  variants and overrides in order. Inline `style` takes final precedence.
- A narrower spacing property wins over a broader one, even from an earlier
  `css` array entry. To override `paddingInlineStart`, set `paddingInlineStart`.
  `width`, `height`, `inlineSize` and `blockSize` win over `size` the same way.
  This holds within one breakpoint and state. A broader property set at a larger
  breakpoint, or in a state such as `_hover`, wins while that breakpoint or state
  applies. Set the narrower property there too.
- `paddingX` and `paddingInline` are two names for one property, as are the
  other X, Y, inline and block pairs. Use one name per element. They follow the
  writing direction.
- Do not let a prop that can be `undefined` follow a value for the same property.
  Panda 2.7 and 2.8 leave out the CSS for the first value, so the style can
  disappear. This is not limited to spacing. Give both values in one place:

  ```tsx
  // The base color can be missing when isActive is false.
  <Box css={[{ color: "colorText" }, { color: isActive ? "colorTextLink" : undefined }]} />

  // Both colors are generated.
  <Box color={isActive ? "colorTextLink" : "colorText"} />
  <Box css={[{ color: "colorText" }, isActive ? { color: "colorTextLink" } : {}]} />
  ```

  `isActive && { color: "colorTextLink" }` in a `css` array has the same problem.

- Keep values visible in scanned JSX or local objects. Panda can miss values
  that only exist at runtime. Use inline styles or CSS variables for those
  values. Use `style` for browser properties that Panda does not support.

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
bun run check:static
```

| Script                  | What it does                                    |
| ----------------------- | ----------------------------------------------- |
| `bun run check:static`  | Typecheck, lint, and check formatting           |
| `bun run typecheck`     | Typecheck with `bun check`                      |
| `bun run lint`          | Lint with oxlint                                |
| `bun run lint:fix`      | Lint and apply fixes                            |
| `bun run format`        | Format with oxfmt                               |
| `bun run format:check`  | Check formatting without changing any file      |
| `bun run tokens:build`  | Generate light/dark values, types, and metadata |
| `bun run build`         | Generate tokens and Panda modules               |
| `bun run build:package` | Build everything that the package ships         |
| `bun run test`          | Build and test the Insert contract              |
| `bun run test:browser`  | Build and test rendered styles in Chromium      |

CI runs `bun run check:static`, `bun run test` and `bun run test:browser` on every
pull request and on `main`. It also packs the package and loads it in Node.

### Build the package

```bash
bun pm pack
```

This builds the package and writes `insert-ui-react-<version>.tgz`. It is the same file
that npm downloads during an install. To try it in an app, run
`npm install <path to the .tgz file>`.

`bun run build:package` runs these steps in order:

1. Generate the token modules.
2. Generate `styled-system/` with `panda codegen`.
3. Compile `src/` to JavaScript, types and source maps in `dist/`.
4. Write `dist/panda/` with `panda lib`. This also updates the generated entries in
   `package.json`. Commit any change it makes.

The build does not remove old files from `dist/`. Use a clean checkout for a release.
If Panda cannot read the styles stored in the package, it scans the files passed to
`panda lib --files`. Add new component files to that option.

### Tests

- `tests/*.test.ts(x)` run in Bun. Use them for token logic, exports, class names
  and generated CSS.
- `tests/browser/*.browser.tsx` render Box and Text in Chromium and read computed
  styles. Use them when the question is which style wins: overlapping props,
  overrides, breakpoints, states and themes.
- Run `bunx playwright install chromium --only-shell` once before the browser tests.
- Browser tests share one stylesheet, as an app does. Write style values in the
  test's JSX so Panda can find them.

Edit `tokens/light.json`, `tokens/dark.json`, or the CSS/negative-spacing entries
in `tokens/css.json`, then run `bun run tokens:build`. The build uses Terrazzo;
consumers do not need it at runtime. The source is DTCG-based JSON with an explicit
CSS companion for values that the standard cannot represent.

Generated light/dark modules, types and metadata are local build output and are
not committed. The build, typecheck and test scripts generate them before use.
Commit the token sources, generator and handwritten API code. Insert builds and
tests independently; no Paste package, checkout or copied comparison fixture is
required.

Retained tests cover Insert's export/category mapping, negative-spacing
derivation, consumer overrides, source validation, TypeScript API boundaries and
which style wins in a browser. Prototype proofs remain historical evidence in
Linear. Their harnesses and dependencies are not part of this token
implementation.

The [token contract](https://linear.app/sitaggart/document/token-source-and-consumer-contract-proposal-ec2663b52ee5)
is the source of truth for the agreed boundaries and exceptions. The pinned Paste
revision and one-time migration evidence are recorded in Linear. Ongoing tests
check Insert's custom token logic and API boundaries.

Lint and format rules come from [`@sitaggart/lint-config`](https://github.com/SiTaggart/lint-config).

## License

[MIT](LICENSE)

Token data and interaction selectors are derived from Twilio Paste at revision
`080ab853ecbe94008f8337c68d917d4e1f637d85`. Copyright (c) 2019 Twilio Inc.
The applicable MIT notice is retained in [tokens/LICENSE](tokens/LICENSE).
This is attribution for imported source, not a runtime or build dependency.
