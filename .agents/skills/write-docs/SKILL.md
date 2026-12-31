---
name: write-docs
description: Write, update or review Insert documentation. Use for new pages, Paste ports, component guides and their live examples.
---

# Write Insert documentation

## Start with the source

For new Insert material, identify the reader’s task and the decision they need
to make. Verify the behavior in the public API, tests and a working example.
For updates and reviews, also read the full existing page.

For docs without a Paste source, continue with [Write for the reader](#write-for-the-reader).

### Paste ports and existing Paste guides

Start with the original page
under `packages/paste-website/src/pages` at the [pinned revision](../../../README.md#license).
Use its sections, prose and examples as your starting draft. Follow links to
supporting material. If Paste has no page, use its stories or callers. Trace
each scenario to the code that demonstrates it.

1. Work in source order through every section, paragraph, illustration,
   comparison and example. Include content guidance and common mistakes.
2. In the component inventory, link each section, lesson and example to its
   source. Note what each passage teaches. Mark each lesson, example, rule,
   variant, size, prop and API behavior as kept, changed or dropped.
3. Before building, get maintainer approval for substantive changes, omissions
   and example substitutions. You can regroup intact material under the
   component headings below.

## Write for the reader

Apply the plain language principles in [ISO 24495-1:2023](https://www.iso.org/standard/78907.html)
and the technical writing principles in [ASD-STE100](https://www.asd-ste100.org/about_STE.html).

- Put the reader’s decision first. Use headings that name the task or choice.
- Keep each passage’s purpose, reasoning, instructions, qualifications,
  exceptions and accessibility advice. Put conditions before actions. Give
  one instruction per sentence. Use the same term for the same thing.
- Keep useful illustrations and comparisons. Explain the difference in text
  so readers can decide without seeing the image.
- Keep the original scenarios. Adapt the code and prose to approved Insert
  behavior. Tell readers what to try and what they should see or hear.
  Then add useful Insert advice.

### Example of a Screen Reader Only adaptation

A poor summary of [About Screen Reader Only](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-website/src/pages/components/screen-reader-only/index.mdx?plain=1#L52-L83)
says “Give screen reader users more context.” It loses how the component
works, when layout alone conveys a relationship and why visible repetition
can be unnecessary.

Keep the standalone explanation and the example that applies it.

> **About Screen Reader Only**
>
> ScreenReaderOnly hides content visually while keeping it available to
> assistive technology. If only the layout shows how controls relate, add
> hidden text to explain the relationship. This gives screen reader users
> the same context without repeating information on screen.
>
> **Give a card a heading**
>
> Headings show the structure of a page and help people navigate by section.
> The Flex card already makes its subject clear visually. Give it a hidden
> “Flex” heading so readers can find the card by heading. Keep “Launch Flex”
> and “View all projects” visible.

A delivery address also demonstrates a hidden heading. It replaces the Flex
card and its actions, so the substitution needs approval.

Compare the voice control advice in Paste's
[Button versus Anchor](https://github.com/twilio-labs/paste/blob/080ab853ecbe94008f8337c68d917d4e1f637d85/packages/paste-website/src/pages/patterns/button-vs-anchor/index.mdx?plain=1#L135)
with [Navigate with Button styling](https://insert-ui.dev/button#navigate-with-button-styling).
Even if every demo renders, can readers explain why a voice command to click a
button can fail when a link looks like a button?

## Organize a component guide

Copy the [Markdown outline](assets/component-guide.md) for a new component guide.
Replace the prompts with content. For other docs, including getting started
and the token explorer, choose a structure that fits the task.

- Use one `#` title and a short introduction. Keep About, Accessibility,
  Examples and API as `##` sections. Use a natural name such as “About Buttons”.
  Include the other sections only when useful. Give special topics a natural place.
- Use `###` for individual demos and topics within a group. Use `####` for
  deeper topics. Preserve existing heading IDs and demo filenames. Keep
  standalone `##` demos and demos attached to their original `## About` heading.

## Review the result

- [ ] For Paste content, compare the full original and the rendered page
      side by side in source order. Check each passage for the full explanation
      and teaching detail, even when a matching topic or demo exists.
- [ ] For Paste content, use the same inventory. Link each section and lesson to its
      destination and each example to its demo. Explain differences, including
      omissions. If review reveals a substantive change, omission or
      replacement example, confirm maintainer approval or restore the original.
- [ ] Check that readers can find the decision, explain why it matters and
      perform the task. For new material, verify each instruction against
      the result. Check links, heading order and the public API.
- [ ] For guides, [check the built page and live examples](../../../README.md#add-and-check-live-examples).
      Compare the demos before and after the edit. Verify that each still
      appears under the intended heading and teaches the same scenario.
- [ ] In the PR, report verification results and gaps. For Paste ports and
      guide comparisons, include the final inventory.
