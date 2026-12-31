# Working on Insert

## Purpose

Preserve and evolve Twilio Paste as a complete, reusable, open-source design
system after Twilio retires it. Keep its components, tokens, themes, APIs,
accessibility work, patterns, guidance, examples and assets available. Insert
builds, runs and tests independently of Paste.

Make the intended behavior the easiest path in the public API. Use types,
configuration and tests to enforce it. Keep implementation guidance in the
repository beside the work it describes.

For planning and tracking, use the [Insert project in Linear](https://linear.app/sitaggart/project/insert-1ebfc5757563)
with the personal connection and the Sitaggart (`SIT`) team. Read the relevant
issues and project documents before starting. Publish lasting plans, design
documents and project decisions in Linear as the single record for each.
Link each record to its issues.

## Design rules

- Use the system to build the system. Build the docs site, stories and examples
  with public `@insert-ui/react` components and semantic tokens. Preserve supported
  theme overrides. Prefer a component that fits, such as `Button` for Copy.
  Examples that teach a primitive can use it directly, as in
  [Box style states](apps/docs/src/examples/box/style-states.tsx).
  When a component is missing, use accessible HTML with Insert primitives until
  it is ready. Track the replacement in Linear and link it to the component issue
  when available.
- Track coverage across the full Paste system, including guidance and examples.
- Identify and build shared dependencies first. Compose them into the components
  that use them.
- Keep semantic tokens public and palette values internal. Preserve categories,
  aliases, descriptions and theme relationships in each port.
- Release components together unless the maintainer agrees to independent versions.

## Component architecture

- Compose public primitives. Expose visual parts that consumers can style or
  replace. Keep internal layout private. Each part styles itself.
- The surrounding layout owns placement, outer spacing and alignment among
  siblings. A reusable component owns its content, appearance and internal
  layout. Support consumer customization through standard style props.
  Show this separation by default in code examples. A Card should use the
  same props in a grid and a stack.
- Components provide accessible semantics, keyboard behavior, focus and state
  coordination by default. Assess native HTML and CSS alongside React Aria
  Components for each task. Prefer React Aria's interaction defaults when Paste
  differs. Use React Aria directly where practical. A wrapper must add behavior
  or provide a stable component API.
- Follow the [Box and Text style rules](packages/react/README.md#style-rules)
  for every visual component and public part. Support responsive values, states,
  `className` and `style`. Enforce token categories and use Panda's generated
  types for other CSS properties.
- Use themes for shared semantic values and style props for individual instances
  in code, examples and guidance. Forward prop names unchanged to Box. Put
  conditional values in the style prop. Give Panda explicit variant and size
  values. Reserve inline styles and CSS variables for runtime values.
- Apply `cva` variants with `styled(Box, variants)`. Pass consumer style props
  through so Panda merges defaults, variant and size, then overrides by property,
  breakpoint and state. Explicit inline styles take precedence.
- Use Panda's standard build integration for all extraction, merging and CSS
  generation. Scan only Insert and consumer components at build time. Insert
  supplies the theme, conditions, utilities and type restrictions. Keep the
  [codegen plugin](packages/react/panda.codegen.config.ts) local to Insert.
  It removes the `css` prop from Box, Text and their variants while preserving
  generated `css()` for app re-exports.
- Keep styling identical in development and production. Provide readable
  component and style names, original TSX source maps and useful diagnostics in
  development. Limit development checks to those builds.

### Icons

Follow the [Icon guide](packages/react/src/components/icon/icon.mdx) for imports,
labels, decorative icons, size and color. Center icons beside their text.

## Component folders

- Give each component one kebab-case folder directly under
  [components](packages/react/src/components). Categories belong in docs navigation.
  Follow [Button](packages/react/src/components/button) for file names. Keep props
  with the component, one file per compound part and a separate styles file only
  when the component file gets too large.
- Keep each `index.ts` to public exports. Export the folder from the
  [package entry](packages/react/src/index.ts).
- Put shared styling rules and types in [styling](packages/react/src/styling).
  Keep component styles under `src/components` for Panda to scan. Use the
  `.stories`, `.browser` and `.test` suffixes so Panda excludes those files
  from published styles.

## Component definition of done

1. **Before a port**, classify every Paste variant, size, prop, example and rule
   as kept, changed or dropped. Include API behavior, usage and accessibility
   guidance. Get maintainer agreement for each change or omission before building.
2. **Check the API.** Refs, events, ARIA attributes and style props reach their
   intended elements. Check that props such as `offset` reach React Aria when
   Box recognizes the same name. Apps supply all text through props or children,
   including screen reader text. Where practical, make invalid prop combinations
   fail type checking. Use stories and consumer examples as the component type checks.
3. **Exercise every variant, size and prop-controlled state.** Write
   [stories](README.md#storybook) with `preview.meta` and `meta.story` using real
   elements with accessible names. Verify styles and consumer overrides for
   each variant and state in browser tests.
   Run `bun run storybook:build`, inspect the built
   stories and render the built component with `renderToString` in Node.
4. **Write the guide.** Keep usage and accessibility guidance in plain Markdown
   in the component's `.mdx` file. Add at least one separate live TSX example per
   guide. Follow the [docs workflow](README.md#docs-site) for section IDs, file
   paths and build checks. Check each demo and View TSX in all three themes.
5. **Report coverage in the PR.** Include the final inventory, map each Paste
   example to its demo and explain approved changes and omissions. Include the
   [verification results](#verification) and any gaps.

## Working rules

- Verify behavior in source. Resolve routine choices from evidence. Get maintainer
  agreement before changing scope, changing the public API or omitting any
  upstream feature or content.
- Write guidance in plain English. Use comments to explain why a constraint matters.
- Record upstream credits and revisions centrally in the [root README](README.md#license).
  Include required copyright and license notices in the distributed package.
- For each PR that changes what people install, add a consumer-facing
  [changeset](README.md#release).
- Keep temporary work, prototypes and migration proofs under `.ai/`. Record useful
  findings in Linear. Leave proof scripts, dependencies and harnesses out of the
  deliverable.
- Keep credentials, secrets and environment files out of commits. Push only to
  feature branches. Reserve updates to `main` and `master` for merged PRs.
  Get explicit approval for destructive Git actions or reverting user edits.
  Simon alone handles merging, auto-merge and merge queues.

## Verification

- Run `bun run check:static` for types, lint and formatting. Follow the
  [development checks](README.md#develop) before opening a PR. For ports, check
  token and theme parity. For styling changes, verify generated CSS in a consumer
  build, including server rendering and lazy navigation.
- Keep [tests](README.md#tests) beside their source with the same base name.
  Retain tests for Insert's logic and supported behavior. Use Bun for logic and
  a real browser for rendered UI. Check what people see and do.
- Inspect every new or changed story in light, dark and forest. Fix accessibility
  violations. Limit any [accessibility exception](README.md#accessibility-checks)
  to one element and one rule, with the reason in a comment.
- For interactive UI, verify semantics, keyboard use and focus in a browser.
  Cover behavior Insert controls in browser tests. Check hover, focus and pressed
  contrast against WCAG AA in all three themes. Screen reader testing is optional.
- Report verified results, workflow effects, regressions, blocked checks and
  remaining gaps. Label planned behavior separately.
