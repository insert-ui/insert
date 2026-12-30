<img src="https://raw.githubusercontent.com/insert-ui/insert/main/assets/icon.svg" width="64" height="64" alt="">

# @insert-ui/react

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
tokens, category-specific types, and independent consumer overrides. Box, Button,
Icon, Text and the themes are in one package, `@insert-ui/react`. The API can
change before 1.0.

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

### Icons

Install `@tabler/icons-react` in the app when you use its drawings directly.
Icon uses the text color and the `sizeIcon30` token by default. Use `decorative`
when the text gives the same information. Otherwise, supply a translated `title`.

```tsx
import { Button, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";

<Button aria-label="Add event">
  <Icon decorative icon={IconPlus} />
</Button>;
```

### Package entries

| Entry                          | Use                                                        |
| ------------------------------ | ---------------------------------------------------------- |
| `@insert-ui/react`             | Box, Button, Icon, Text and their types                    |
| `@insert-ui/react/theme`       | `createTheme`, `lightTheme`, `darkTheme` and `themePreset` |
| `/css`, `/jsx`, and the others | Panda needs these to build. Do not import them in an app.  |

Style props are the one way to style Box and Text. They have no `css` prop.

Import `cva` from your app's `styled-system/css` to define variants. `cva` accepts values
such as `[13px]`, which Box and Text reject. Use token names in variants to stay within
Insert's scale.

Panda also puts its `css` function in `styled-system/css`. Use it for elements that are not
Insert components. Panda does not merge its classes with style props, so on Box or Text the
stylesheet order decides which style applies. Panda's `styled` function is not supported.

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
import { Box, Text } from "@insert-ui/react";

export function Notice({ isActive }: { isActive: boolean }) {
  return (
    <Box
      as="section"
      padding={["space20", "space40", "space50", "space60"]}
      _hover={{ opacity: 0.8 }}
    >
      <Text as="h2" color={isActive ? "colorTextLink" : "colorText"}>
        Account
      </Text>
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

- Box and Text accept Panda's shorthand names, such as `p`, `px`, `mt`, `w` and
  `rounded`. A shorthand accepts the same values as its full name. Two names differ from
  Panda: `bg` sets `backgroundColor`, so it accepts only background tokens, and `start`
  and `end` are `insetStart` and `insetEnd`, so `<ol start>` still works.
- TypeScript restricts
  design props to their semantic category, including in states and responsive
  values. Margins accept negative spacing tokens. Padding and gaps require
  nonnegative tokens. Other properties use Panda's generated CSS types. Skipping type
  checks lets Panda process raw values.
- Responsive arrays start at the base size, then 400, 1024 and 1232 px.
  A null entry skips that breakpoint. Inline `style` takes final precedence.
- To choose between values, put the choice in the style prop, such as
  `color={isActive ? "colorTextLink" : "colorText"}`.
- A narrower spacing property wins over a broader one, in any order. To override `paddingInlineStart`, set `paddingInlineStart`.
  `width`, `height`, `inlineSize` and `blockSize` win over `size` the same way.
  This holds within one breakpoint and state. A broader property set at a larger
  breakpoint, or in a state such as `_hover`, wins while that breakpoint or state
  applies. Set the narrower property there too.
- `p` and `padding` are two names for one property, as are `paddingX` and
  `paddingInline`. Use one name per element. If you use both and the last one is
  `undefined`, Panda can leave out the rule for the first. The X, Y, inline and block
  names follow the writing direction.
- Keep values visible in scanned JSX or local objects. Panda can miss values
  that only exist at runtime. Use inline styles or CSS variables for those
  values. Use `style` for browser properties that Panda does not support.

## Contributing

Insert is developed at [insert-ui/insert](https://github.com/insert-ui/insert). Its README
explains how to build and test the package.

## License

[MIT](LICENSE)

This package includes the MIT licenses for [Paste](tokens/LICENSE) and
[Tabler Icons](LICENSE.tabler).
