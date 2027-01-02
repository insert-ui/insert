---
"@insert-ui/react": minor
---

Use ButtonGroup to keep related buttons together. Separate buttons can wrap and align within a row. Attached buttons share a single row and keep the focused button visible.

When migrating from Paste, move ButtonGroup outside paragraphs. It renders an inline-flex `div` with an `HTMLDivElement` ref. Replace `element` with Insert style props, `className` or `style`. Replace selectors for `span` or `data-paste-element` with your own class or data attribute.
