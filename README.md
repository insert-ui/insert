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
tokens, category-specific types, and independent consumer overrides. Box, Button,
Icon, Text and the themes are in one package, `@insert-ui/react`. The API can
change before 1.0.

## Install and use

Read the [`@insert-ui/react` README](packages/react/README.md) to install Insert, set up
Panda CSS, add a theme and use Box and Text.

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
with the features they describe. Record upstream credits and revisions in the
[License section](#license).

The repository is a private Bun workspace.

| Path             | Contents                                                      |
| ---------------- | ------------------------------------------------------------- |
| `packages/react` | `@insert-ui/react`, the only package published to npm         |
| `apps/storybook` | Storybook, for viewing and checking components. Not published |
| `apps/docs`      | The docs site. Not published                                  |

The [Insert project in Linear](https://linear.app/sitaggart/project/insert-1ebfc5757563)
is the source of truth for plans, design documents, decisions, and work tracking.

## Requirements

- Bun 1.5.0, from `packageManager`
- Node.js 22.18 or later for oxlint and oxfmt
- Node.js 22.19 or later for Wrangler when you work on the docs site

## Develop

From the repository root, install dependencies and Chromium once.

```bash
bun install
bun run --cwd packages/react playwright install chromium --only-shell
```

Run `bun run verify` before you open a pull request.

| Script                    | What it does                                           |
| ------------------------- | ------------------------------------------------------ |
| `bun run verify`          | Run the static, Bun, package and browser checks        |
| `bun run check:static`    | Typecheck, lint, and check formatting                  |
| `bun run typecheck`       | Typecheck with `bun check`                             |
| `bun run lint`            | Lint with oxlint                                       |
| `bun run lint:fix`        | Lint and apply fixes                                   |
| `bun run format`          | Format with oxfmt                                      |
| `bun run format:check`    | Check formatting without changing any file             |
| `bun run tokens:build`    | Generate light/dark values, types, and metadata        |
| `bun run build`           | Generate tokens and Panda modules                      |
| `bun run build:package`   | Build everything that the package ships                |
| `bun run test`            | Test the Insert contract and docs guide discovery      |
| `bun run test:browser`    | Test rendered styles and check every story in Chromium |
| `bun run storybook`       | Open Storybook with the package source                 |
| `bun run storybook:build` | Build the package, then build Storybook with it        |
| `bun run docs`            | Open the docs site with the package source             |
| `bun run docs:build`      | Build the package, then build the docs site with it    |
| `bun run docs:preview`    | Serve the built docs site in the Workers runtime       |

The package check installs a fresh archive of `@insert-ui/react` in a temporary app
and checks its imports, types and generated CSS.

CI runs the same checks on every pull request and on `main`. It also runs
`bun run storybook:build`, checks that the build does not change `packages/react/package.json`,
and imports the built package in Node from the workspace.

Manage Worker resources, including domains and routes, in the `wrangler.jsonc` file of each app.
Manage Git integration, build commands and credentials in Workers Builds.

### Storybook

Run `bun run storybook`, then open http://localhost:6006. An edit to a component or story
shows without a restart. Run `bun run tokens:build` after you edit a token.

Use the paintbrush button in the toolbar to change the theme. "Forest" is an example of a
theme that an app adds. It is in `apps/storybook/themes.ts`.

Put stories next to the component, such as `button.stories.tsx`. Import components from
`@insert-ui/react`, as an app does. Use inline `style` only for values known at runtime, such
as a list of every token.

`bun run storybook:build` loads the built package and generates CSS as an app does. The output
is in `apps/storybook/storybook-static`.

#### Accessibility checks

`bun run test:browser` checks every story with [axe](https://github.com/dequelabs/axe-core)
in the light, dark and forest themes. A violation fails the command and CI. The Accessibility
panel in Storybook shows the results for the current story and theme.

If a check fails, first make sure that the story uses the tokens as their descriptions in
`packages/react/src/tokens/metadata.json` say. If the result is still wrong for one element,
exclude that element from that rule in its story. Give the reason in a comment.

```tsx
export const Example = meta.story({
  parameters: {
    a11y: {
      config: {
        // Reason: say why this element does not need to pass.
        rules: [{ id: "color-contrast", selector: "*:not([data-low-contrast])" }],
      },
    },
  },
  render: () => <Text data-low-contrast>Example</Text>,
});
```

Known gaps:

- The checks run only in Chromium. They find some accessibility problems, not all. Also test
  with a keyboard. A screen reader can find more, but the
  [definition of done](AGENTS.md#component-definition-of-done) does not require one.
- They check each story as it first renders, not its hover or focus styles.
- Nothing compares screenshots, so look at visual changes yourself.

### Docs site

The [TanStack Start](https://tanstack.com/start) app publishes Tokens and all component guides.
It uses version 1 of the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/)
to load the Worker settings from `apps/docs/wrangler.jsonc`.

Run `bun run docs`, then open http://localhost:3000. An edit to a component, guide or page shows
without a restart. Run `bun run tokens:build` after you edit a token.

To check the production build locally, stop the development server first.

1. Run `bun run docs:build`. This builds the package and uses it to render each page as
   HTML in `apps/docs/dist/client`. Readers can open each page before JavaScript runs.
2. Run `bun run docs:preview`. Open http://localhost:3000 to check the Worker and static files.
3. In `apps/docs`, run `bunx wrangler deploy --dry-run` to check the build without publishing it.

Before you add, update or review a guide, [start with Paste](#preserve-paste-lessons).

To publish a guide, add `packages/react/src/components/<slug>/<slug>.mdx`. Use the same
kebab-case name for the folder and file. For example, `date-picker/date-picker.mdx` publishes
`/date-picker`. Start with a plain Markdown heading such as `# Date picker`, then a short
introduction. The heading sets the browser title and the link text. Guides appear in alphabetical
order after Tokens. The build follows these links to render each guide.

Write plain Markdown. Links to other guides, such as `[Text](../text/text.mdx)`, stay on the
site and keep section links. Other relative links open the file on GitHub.

#### Preserve Paste lessons

1. **Open the original page** under `packages/paste-website/src/pages` at the
   [pinned Paste revision](#license). Use its sections, prose and examples as
   your starting draft. Follow links to supporting material. If Paste has no page,
   start with its stories or the code that uses the component.
2. **Work through the source in order.** Read each section and paragraph with its
   illustrations, comparisons and examples. In the component inventory, link each
   section, lesson and example to its source. Note what each passage teaches, including
   content guidance and common mistakes. Mark each lesson, example, rule, variant,
   size, prop and API behavior as kept, changed or dropped.
   Get maintainer approval for substantive changes, omissions and example
   substitutions before you start the work.
3. **Adapt the original for Insert.** Use ISO 24495-1 and ASD-STE100 to clarify the
   wording. Keep each passage’s purpose, reasoning, instructions, qualifications,
   exceptions and accessibility advice. Explain what to choose and what can go
   wrong. Keep useful illustrations and comparisons. Describe the differences
   in text. Use Insert’s approved API and behavior to make the original examples
   work. Keep their scenarios. Then add useful Insert guidance.
4. **Compare the full source and rendered guide side by side.** In the same
   inventory, link each section and lesson to its destination and each example
   to its demo. Check each passage for the full explanation and teaching detail.
   Explain each difference, including omissions.
   If review reveals an unapproved change covered by step 2, restore the
   original material or get maintainer approval before completing the review.

For ScreenReaderOnly, mark a standalone About explanation reduced to an
introductory sentence as changed. A delivery address in place of the Flex card
also counts as a change, even when both demos teach hidden headings.

Compare the voice control advice in Paste's
[Button versus Anchor](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-website/src/pages/patterns/button-vs-anchor/index.mdx?plain=1#L135)
with [Navigate with Button styling](https://insert-ui.dev/button#navigate-with-button-styling).
Even if every demo renders, can readers explain why a voice command to click a
button can fail when a link looks like a button?

#### Add and check live examples

Add at least one live example to every guide. For a `## Select a range` section in
`date-picker.mdx`, create `apps/docs/src/examples/date-picker/select-a-range.tsx`. Use the
section ID from the guide link as the filename. Export a React component as the default.
Use public Insert imports and keep the example self-contained. The site loads the component
under the heading and shows the same file in **View TSX**. No route edits are needed.

Run `bun test ./apps/docs/src` to check guide and example discovery. In all three themes,
check the built page, keyboard use, narrow layouts, each demo and **View TSX**.
Follow a link to another guide and check that the theme stays selected.

TanStack Router writes `src/routeTree.gen.ts`. Commit it, because the type check needs it. Do not
edit it.

### Build the package

```bash
cd packages/react
bun pm pack
```

This builds the package and writes `insert-ui-react-<version>.tgz`. It is the same file
that npm downloads during an install. To try it in an app, run
`npm install <path to the .tgz file>`.

`bun run build:package` runs these steps in order. Paths are relative to `packages/react`.

1. Generate the token modules.
2. Generate `styled-system/` with `panda codegen`.
3. Compile `src/` to JavaScript, types and source maps in `dist/`.
4. Write `dist/panda/` with `panda lib`. This also updates the generated entries in
   `package.json`. Commit any change it makes.

The build does not remove old files from `dist/`. CI builds each release from a clean
checkout.
If Panda cannot read the styles stored in the package, it scans the files passed to
`panda lib --files`. That option covers every built file in `dist/components/`.

Panda excludes stories and tests from the component styles. The package also
excludes these files and the component guidance.

### Load the source in a workspace app

`@insert-ui/react` and `@insert-ui/react/theme` have an export condition named
`@insert-ui/source` that points to the TypeScript source. The root `tsconfig.json` enables
it, so type checks do not need `dist/`. Extend that file in a workspace app, and add the
condition to the app's development bundler. Without the condition, every tool loads `dist/`,
as it does for people who install the package.

The condition does not update CSS. In development, use a Panda config that also scans
`packages/react/src/components/`.

### Tests

Paths are relative to `packages/react`.

Put each test next to the file it tests, with the same base name.

- `*.test.ts(x)` run in Bun. Use them for token logic, exports, class names
  and generated CSS.
- `src/components/*/*.browser.tsx` render a component in Chromium and read computed
  styles. Use them when the question is which style wins: overlapping props,
  overrides, breakpoints, states and themes. `browser-setup/` has the shared setup.
- `*.stories.tsx` are also tests. Each one must render and pass the
  [accessibility checks](#accessibility-checks) in every theme.
- The type check covers component usage in stories and browser tests.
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

## Release

Add a changeset to each pull request that changes what people install. A changeset is a
small file with the size of the change and its release note.

```bash
bunx changeset
```

Before 1.0, choose "minor" for a breaking change and start the note with `**Breaking:**`.

[Changesets](https://changesets.dev) keeps a "Version Packages" pull request open. It
collects the notes, changes the version and updates
[CHANGELOG.md](packages/react/CHANGELOG.md). GitHub stores no npm token.

1. Merge the "Version Packages" pull request. When the checks pass on `main`, the "Stage
   release on npm" job uploads the package that CI tested.
2. Run `bunx npm@11 stage list @insert-ui/react`, then `bunx npm@11 stage approve <stage-id>`.
   You can also approve it in "Staged Packages" on npmjs.com. Both ask for two-factor
   authentication. People can install the version after you approve it.

If only the staging job fails, fix the cause and run the job again. If the release needs a
code change, merge the fix with a changeset, then merge the next "Version Packages" pull
request.

### Set up releases

Do these steps once.

#### Let Changesets open pull requests

GitHub holds CI on a pull request that a workflow opens with its built-in token. A GitHub App
avoids that. It trusts `version.yml` on `main`, so it needs no private key.

1. Create a [GitHub App](https://github.com/organizations/insert-ui/settings/apps/new) in the
   `insert-ui` organization. Turn off its webhook. Give it write access to "Contents" and
   "Pull requests". Allow installation only on this account.
2. Install it on the `insert` repository only.
3. In the app settings, open Credentials > Workload federation and add a policy for the
   `insert-ui/insert` repository, the `.github/workflows/version.yml` workflow, the `main`
   branch and the `push` event.
4. Save the app's client ID as a repository variable named `RELEASE_APP_CLIENT_ID`.

Install the [Changesets bot](https://github.com/apps/changeset-bot) too. It comments on each
pull request to say whether it has a changeset.

#### Connect npm to this repository

Do this on the day of the first automated release. npm removes the connection if nothing is
published within two days.

```bash
bunx npm@11 trust github @insert-ui/react --file ci.yml --repo insert-ui/insert --allow-stage-publish
```

After that release, open the package settings on npmjs.com and select "Require two-factor
authentication and disallow tokens".

## License

[MIT](LICENSE)

Insert adapts tokens, interaction selectors, components, icons, examples and guidance from
[Twilio Paste](https://github.com/twilio-labs/paste/tree/080ab853ecbe94008f8337c68d917d4e1f637d85)
at revision `080ab853ecbe94008f8337c68d917d4e1f637d85`. Copyright (c) 2019 Twilio Inc.
The React package includes [Paste's MIT license](packages/react/tokens/LICENSE).

Insert uses [Tabler Icons for React 3.64.0](https://github.com/tabler/tabler-icons/tree/e5a9efbccc476fb83f452c45afd5e40da2a77fdc)
for interface icons. Copyright (c) 2020-2026 Paweł Kuna.
The React package includes [Tabler's MIT license](packages/react/LICENSE.tabler).

The interaction selectors draw on [Chakra UI](https://github.com/chakra-ui/chakra-ui)
and [WAI-ARIA states and properties](https://www.w3.org/WAI/PF/aria-1.1/states_and_properties).
For Icon, see Paste's [IconWrapper](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-icons/src/helpers/IconWrapper.tsx)
and [icon guidance](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-website/src/pages/components/icon/usage-guidelines/index.mdx).
For Button, see Paste's [usage and accessibility guidance](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-website/src/pages/components/button/index.mdx)
and [Button versus Anchor](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-website/src/pages/patterns/button-vs-anchor/index.mdx).
