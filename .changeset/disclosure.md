---
"@insert-ui/react": minor
---

Use Disclosure to show or hide a section from its heading. Choose a plain or contained layout and use `useDisclosureState` to control it from another action.

When you migrate from Paste, move the panel ID from `DisclosureContent` to
`baseId` on `Disclosure` or its state hook. The heading button uses that ID
to identify the panel.
