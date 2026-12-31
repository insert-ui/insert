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

- Use the system to build the system. Build the docs site, stories and examples
  with public `@insert-ui/react` components and semantic tokens. Keep supported
  theme overrides. Prefer an existing component when it fits. For example, use
  `Button` for Copy instead of `Box` as a button. If a component is missing, use
  accessible HTML with Insert primitives. Track the replacement in Linear and
  link it to the component issue when available.
- Track coverage against the full Paste system. Keep guidance and examples with
  the features they describe. Get agreement before omitting upstream features or
  content; make intentional API and behavior changes explicit.
- Keep semantic tokens public and palette values internal. Preserve token
  categories, aliases, descriptions, and theme relationships when porting.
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
- Use style props as the one way to style components, in code, examples and guidance.
  Put a choice between single values in the style prop, such as
  `color={isActive ? "colorTextLink" : "colorText"}`, so Panda generates CSS for each
  choice.
- Keep Panda's `css` prop off Box, Text and their variants with
  `src/styling/remove-css-prop.ts`. Keep `css()` in the generated code, because each app's
  `styled-system/css` re-exports it. Run it from `panda.codegen.config.ts`, because `panda lib`
  publishes the plugins in `panda.config.ts` to apps.
- Define component variants with `cva` and apply them with `styled(Box, variants)`. Pass
  consumer style props to the styled component, so Panda merges them with the variant by
  property, breakpoint and state.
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

### Icons

- Import each Tabler icon from its own path, such as
  `import IconPlus from "@tabler/icons-react/icons/IconPlus"`. This keeps Node
  from loading the full catalog.
- Use `<Icon decorative icon={IconPlus} />` when text gives the meaning.
  For an icon-only control, put the accessible name on the control. When the
  drawing adds information, give Icon a translated `title` instead of `decorative`.
- Icon inherits text color and defaults to `sizeIcon30`. Use a `sizeIcon`
  token to match a different line height. Center the icon beside the text.

## Component folders

- Give each component one kebab-case folder in `packages/react/src/components`. Do not
  add category folders. Categories belong in documentation navigation, so a category
  change does not move code.
- Use these files. Add only the files that the component needs:

  ```text
  button/
    index.ts              public exports only
    button.tsx            component and prop types
    button.stories.tsx    examples and states
    button.browser.tsx    browser tests
    button.mdx            usage and accessibility guidance
    button.styles.ts      styles, when button.tsx is too large
    button.test.tsx       Bun tests for logic, not rendered UI
  ```

- Use one file per part of a compound component, such as `dialog-title.tsx`, in the
  same folder.
- Write stories with `preview.meta` and `meta.story`. Import components from `@insert-ui/react`.
- Export the folder from `packages/react/src/index.ts`, which contains public exports
  only.
- Put styling rules and types that components share in `packages/react/src/styling`.
  Panda scans only `src/components`, so keep component styles there.
- Keep the `.stories`, `.browser` and `.test` suffixes. Panda uses them to exclude
  these files from the published styles.

## Component definition of done

A component is done when it meets this list, the [working rules](#working-rules) and the
[verification rules](#verification).

Every component:

- **Paste coverage:** Before you build, list each Paste variant, size, prop, example and rule as kept,
  changed or dropped. Get the maintainer's agreement to every change and drop. Put the final
  list in the pull request.
- **Props:** Make refs, events, ARIA attributes and consumer style props work on the element
  that they belong to.
- **Types:** Make invalid prop combinations fail the type check where practical.
  Check component usage in stories and consumer examples. Do not add separate
  component type tests.
- **Layout:** Do not set an outer margin by default. Do not style children from the parent.
- **Text:** Do not write English text into a component. Take all text from the app, through props
  or children, including text for screen readers.
- **Stories:** Show every variant, size and state that props can set. Use a real element with an
  accessible name.
- **Browser tests:** Test the styles for each variant and state, and that consumer style props
  override them.
- **Installed package:** Run `bun run storybook:build`, open the result and check the component's
  stories. Then render the component from the built package with `renderToString` in Node.
- **Live examples:** Map each Paste example to a working demo in the pull request. Explain
  approved changes and omissions. Add at least one demo per guide in
  `apps/docs/src/examples/<slug>/<section-id>.tsx`. Follow the [docs workflow](README.md#docs-site).
  Check the live result and View TSX in all three themes.
- **Guidance:** Port Paste's usage and accessibility guidance to the component's `.mdx` file.
  Use only plain Markdown until SIT-141 decides the docs format.
- **Gaps:** List what you did not test in the pull request. Screen reader testing is not required.

Interactive components also:

- **Behavior:** Use React Aria Components for behavior, directly where practical. Add a wrapper
  only when it provides behavior or a stable component contract beyond forwarding props. Check
  props that share a name with a style prop, such as `offset`, because Box can consume them
  before React Aria receives them.
- **Keyboard and focus:** Check semantics, keyboard use and focus in a browser. Add browser tests
  for the parts that Insert's code affects. Do not retest React Aria.
- **Contrast:** Check hover, focus and pressed styles against WCAG AA in all three themes. The
  automatic checks cover only the first render of each story.

## Working rules

- Verify behavior in source. Record upstream credits and revisions in the root
  [README](README.md#license). Do not add attribution comments or footers to individual
  files. Keep required copyright and license notices in the distributed package.
- Keep changes within the agreed scope. Resolve routine choices from
  evidence; ask when a decision materially changes the public API or scope.
- Preserve accessibility guidance.
- Use plain English in documentation. Explain why in comments.
- Add a changeset to each pull request that changes what people install. Write the release
  note for people who use Insert. [README.md](README.md#release) has the steps.
- Keep temporary agent artifacts under `.ai/`. Publish lasting plans and design
  documents in Linear and link them to related issues. Do not keep duplicate
  project context in the repository.
- Keep secrets and environment files out of commits. Do not push to `main` or
  `master`. Leave PR merging, auto-merge, and merge queues to the maintainer.

## Verification

Put each test next to the file it tests, with the same base name, such as
`create-theme.test.ts` beside `create-theme.ts`.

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

Run `bun run check:static` for type, lint, and format checks. Check token and
theme parity for ports. Use consumer builds to verify generated CSS. Test accessible
behavior when adding UI. Look at each new or changed story in all three themes.
Fix accessibility violations. Exclude a rule only for one element, with the reason in a
comment. Report the result, workflow effects, and any blocked
checks or remaining gaps. Do not describe planned capabilities as implemented.
