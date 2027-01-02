---
"@insert-ui/react": minor
---

Migrate Disclosure and Summary Detail to React Aria Components. Rename `DisclosureContent` to `DisclosurePanel`. Replace `visible` with `defaultExpanded` and use `isExpanded` and `onExpandedChange` instead of the state hooks. Use `isDisabled` for disabled triggers and CSS transitions for panel animation.
