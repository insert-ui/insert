---
"@insert-ui/react": minor
---

Use FilePicker and FilePickerButton to choose files in a form, show their names and translate the action and empty state.

When migrating from Paste, supply the required `i18nNoSelectionText` string. Insert has no English fallback.
Use an `HTMLSpanElement` ref and span props on FilePickerButton. Remove button-only props such as `type` and set `disabled` on FilePicker.
