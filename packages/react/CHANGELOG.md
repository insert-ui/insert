# @insert-ui/react

## 0.3.0

### Minor Changes

- b9ff754: Add AI Chat Log for assistant conversations with animated replies, source links, feedback actions and a message history hook.
- 05b6c97: Use AlertDialog with React Aria DialogTrigger to confirm an irreversible action. Supply translated actions and disable confirmation until the user is ready.
- 30ddb0a: Use Alert for system updates, warnings and errors. Supply a translated icon label and, for dismissible alerts, a dismiss label and callback.
- 18cef23: Use `AspectRatio` to reserve space for media or other content as the available width changes.
- e9dc814: Use Avatar to show initials, a portrait or an icon. Use AvatarGroup to overlap people or entities in reading order.
- 2e87027: Use BaseRadioCheckboxControl, BaseRadioCheckboxLabel, BaseRadioCheckboxLabelText and BaseRadioCheckboxHelpText to style native checkboxes and radios.
- 25db89d: Use `Blockquote`, `BlockquoteContent` and `BlockquoteCitation` to quote a passage and credit its author. Set `url` to link the source title.
- 67db027: Use Breadcrumb and BreadcrumbItem to link to parent pages in order.
  Name Breadcrumb with `aria-labelledby` when a heading describes the trail.
  Otherwise, supply a translated `aria-label`. Insert has no default English
  label. Each link uses its visible text as its name.
- c9d2f69: Use Badge to label an attribute or count. Render it as text, a link or a button.
- 4dd75fa: Use ButtonGroup to keep related buttons together. Separate buttons can wrap and align within a row. Attached buttons share a single row and keep the focused button visible.

  When migrating from Paste, move ButtonGroup outside paragraphs. It renders an inline-flex `div` with an `HTMLDivElement` ref. Replace `element` with Insert style props, `className` or `style`. Replace selectors for `span` or `data-paste-element` with your own class or data attribute.

- dcd094c: Use `Icon` with a Tabler icon to inherit text color and get a default size of
  `sizeIcon30`. Pass `decorative` or a translated `title`. Button links use Tabler
  icons, and an icon-only Button recognizes a single Icon and sets its padding.
- 186a3b5: Use Callout to highlight page or section information with a heading, text, a list and an optional dismiss button. Supply translated labels for the message type and dismiss button.
- 5bfe90e: Add Chat Composer for rich text messages, responsive attachments and action buttons. Use Lexical plugins to connect it to a conversation.
- e69e62b: Build conversations with the alpha Chat Log components. Show messages, attachments and events, and use useChatLogger to add or remove entries.
- f37ac8d: Add Checkbox, CheckboxGroup and CheckboxDisclaimer for form choices, plus HiddenCheckbox and CheckboxIcon for custom controls.

  A disabled CheckboxGroup disables every choice, including children with `disabled={false}`. When migrating from Paste, leave the group enabled and disable individual choices if some must stay available.

- 20c1e58: Use Code Block to highlight and copy code, link to its source and switch between languages with tabs.
- b946ddd: Use Combobox to filter grouped options and select one or more values. Set selectionMode to multiple and supply translated pill labels and keyboard instructions to let people remove selections.
- 846ae57: Add Popover, PopoverDialog and DialogTrigger for contextual actions. Use a Button, a PopoverBadgeButton or a controlled Form Pill trigger. Supply the close button label in the language of your app.
- cf34da5: Use `CornerOrnamentContainer`, `CornerOrnamentBase` and `CornerOrnament` to place a count, status icon or avatar at the top or bottom end of another element. The cutout and ornament follow the reading direction.
- d02d49d: Use Disclosure to show or hide a section from its heading. Choose a plain or contained layout and use `useDisclosureState` to control it from another action.

  When you migrate from Paste, move the panel ID from `DisclosureContent` to
  `baseId` on `Disclosure` or its state hook. The heading button uses that ID
  to identify the panel.

- 5ceee28: Use `DisplayHeading` for short brand messages and dashboard numbers. Choose the HTML element with `as` and one of three visual sizes with `variant`.
- 368426d: Use DisplayPillGroup to show a named, read-only list of DisplayPill items.
  Set href on a pill to link to its details.
- b241392: Use the alpha `EditableCodeBlock`, `EditableCodeBlockWrapper` and `EditableCodeBlockHeader` to edit code with local Monaco workers, syntax checks and custom line errors.

  When you migrate from Paste, add the required `i18nLoadingLabel` to each editor. Supply a translated loading message. Insert has no English fallback.

- c3a1efa: Use FilePicker and FilePickerButton to choose files in a form, show their names and translate the action and empty state.

  When migrating from Paste, supply the required `i18nNoSelectionText` string. Insert has no English fallback.
  Use an `HTMLSpanElement` ref and span props on FilePickerButton. Remove button-only props such as `type` and set `disabled` on FilePicker.

- ec0261b: Add File Uploader with a native file chooser, drag and drop events, and removable attachment cards for upload progress and errors.
- 611c8ce: Use `Footnote` to mark an inline reference. Set `tooltipText` to show a short explanation on hover or keyboard focus.
- ed1fcf2: Use FormPillGroup and FormPill to select items by ID with React Aria ListBox and remove them from a form. Supply translated keyboard instructions and an error label for each error pill.
- ae4cc5d: Use HelpText below form controls to show instructions, errors, warnings and confirmations. Inverse variants support dark surfaces.
- 93c7050: Use InPageNavigation and InPageNavigationItem to link related pages and mark the current page. Choose horizontal, equal-width or vertical links on regular and inverse backgrounds.
- 474ff4b: Use InlineControlGroup to give related controls a shared legend, help and error text in a column or a wrapping row.
- 488fef6: Use Anchor for text links with keyboard focus, an inverse variant and an optional
  external link icon with a translated label. Use isExternalUrl and secureExternalLink
  to apply the same external link defaults to custom links.
- 4e7c5bf: Use Button for actions and styled links. It supports keyboard interaction, form submission,
  disabled and loading states, and style props on every variant. Use `as="a"` with `href` for
  navigation. Disabled controls and touch taps no longer keep Button hover styles.
- 8c1ce5f: Add Card to group related content and actions in an article. Adjust padding on any side or use `fillHeight` and `fillWidth` to fill the parent.
- 780499b: Add Description List to group terms with their details. A group can contain several terms, several details or an empty value.
- 991346e: Use `DetailText` for captions, chart legends and footnotes. Set `marginTop="space0"` to remove the gap above the text.
- 17bd378: Use ExampleText to show a sample response in instructions or beside a form field.
- 8599f49: Use Flex to align items in a row or column, wrap them onto new lines and control
  how each item grows or shrinks as the available space changes.
- f0b874f: Add Form and its layout components to group fields with legends and descriptions, pair related controls in two columns and place actions after the fields.
- 172df11: Use `Heading` to choose a heading level with `as` and set its appearance separately with `variant`. Set `marginBottom="space0"` when the layout supplies the gap.
- ea10d18: Use InlineCode to mark up short code fragments in prose or display a standalone identifier.
- a04ee78: Use InputBox to give native fields a shared focus ring, error styles and optional
  content on either side. Use InputChevronWrapper for a decorative dropdown arrow.
- ce8ef29: Add Input for single-line form fields with labels, add-ons and number controls. Use InputElement to build a field with your own frame.

  When migrating from Paste, supply both `i18nStepDownLabel` and `i18nStepUpLabel` for number inputs that can show step buttons. Insert has no default English labels.

- 9550272: Use Separator to mark a break between sections or groups of controls. Set
  `orientation` to `"horizontal"` or `"vertical"`. Set the gap on the surrounding layout.
- 8e3771c: Use `SkeletonLoader` to reserve space for content while it loads. The placeholder
  stays still when people prefer reduced motion.
- d52d97b: Use Stack to arrange items in a responsive row or column. Set `orientation` and
  `gap`. If you use Paste, rename `spacing` to `gap` and use a nonnegative spacing
  token. Wrapped rows now have space between them.
- c71cf11: Add Tooltip and `useTooltipState` for optional descriptions and keyboard shortcuts on hover or keyboard focus.
- 75d205a: Use Truncate to show an ellipsis when text or a link exceeds one line. The full text stays available to assistive technology.
- f10d7b3: Display keyboard shortcuts with KeyboardKey and KeyboardKeyGroup. Use useKeyCombination for pressed feedback or useKeyCombinations to map several shortcuts to actions.
- ca392a0: Use `Label` to name a form control or a group of fields. Use `RequiredDot` to mark a required field. Supply translated text for optional labels and standalone markers, or set `decorative` when the field already exposes its required state.
- 004bcbf: Use MediaObject, MediaFigure and MediaBody to place fixed-size figures beside
  flexible content. Figure spacing follows the reading direction.
- caf70a1: Build action menus with keyboard navigation, links, groups, submenus, persistent choices and Badge triggers.
- a797a6e: Add Meter and MeterLabel to show a measurement within a known range, with optional endpoint labels and a formatted reading.
- c557b34: Use Minimizable Dialog to keep a chat or another task open while people work on the page. Minimizing keeps their entries.
- cb146ab: Use Modal to collect input or show details without leaving the page. Choose a default or wide layout and set the initial focus.
- 4da5373: Add TextArea for multiline input. It grows from three to ten rows by default and supports custom row limits, vertical resizing and add-ons.
- 313b6e2: Use DatePicker to collect a date with the browser's calendar. Use formatReturnDate to display the selected date in another format.
- 2a17955: Use Select, SelectElement, Option and OptionGroup to build native pickers with grouped choices, form validation and multiple selection.
- 6cf83fa: Add Table, THead, TBody, TFoot, Tr, Th and Td for static data with row and column headers, sticky headers, striped rows and horizontal scrolling.
- db57102: Use TimePicker to enter a time with the browser's native control. Use formatReturnTime to format the value without changing what the form submits.
- 325074a: Use ListItem with OrderedList or UnorderedList for related points. Use
  OrderedDisplayList to give numbered steps larger markers and matching headings.
- dbdec7f: Use Page Header to arrange navigation, a title, actions and page details.
  Choose compact spacing for panels. Actions move below the title in narrow spaces.
- d29637a: Use Pagination to move through results with labelled arrows, page numbers, links and range labels.
- 2019fd6: Use `ProgressBar` and `ProgressBarLabel` to show task completion, including tasks with unknown progress.
- b99f0d8: Use Progress Steps to show which steps are complete, current, blocked by errors or still to do. Use links, buttons or static labels in a row or column.
- a3e4230: Use `ScreenReaderOnly` to add a label, heading or extra context that screen
  readers can read without changing the visible layout.
- 041750c: Add RadioButtonGroup and RadioButton for single-choice forms with attached or separate buttons.
- 96adc30: Use RadioGroup and Radio for single-choice fields. Use HiddenRadio for a custom radio indicator.
- 7149711: Migrate Disclosure and Summary Detail to React Aria Components. Rename `DisclosureContent` to `DisclosurePanel`. Replace `visible` with `defaultExpanded` and use `isExpanded` and `onExpandedChange` instead of the state hooks. Use `isDisabled` for disabled triggers and CSS transitions for panel animation.
- 6678648: Use `Paragraph` for a block of text with extra line spacing and `space70` below it.
  Set `marginBottom="space0"` when a Stack supplies the gap.
- e3a6dbe: Use `Spinner` with a translated `title` or mark it `decorative` beside a loading
  message. The arc appears after 250 ms. Set `delay={0}` to show it immediately.
  Spinner and loading buttons show a stationary arc when people prefer less motion.
- ce35255: Use `SiblingBox` inside a label to style a checkbox, radio or file indicator
  when the adjacent input changes state.
- 57266a9: Use Side Modal to preview a record in a dialog on the right side of the page. Use React Aria’s `DialogTrigger` with an Insert `Button` and supply a translated `i18nDismissLabel`.
- 530f0d2: Use Side Panel for filters or an assistant alongside the page. In narrow containers it opens as a full-width dialog. Supply a panel label and a translated close button name.
- 5aa5230: Add Sidebar and Sidebar Navigation with push and overlay layouts, translated skip links, compact icon navigation and React Aria disclosure groups.
- 880cc7b: Use Slider to select a number by touch, mouse or keyboard. Set the range, step and number format to match your field.

  When migrating from Paste, supply both `i18nMinRangeLabel` and `i18nMaxRangeLabel` in your app’s language. You can omit them when `hideRangeLabels` is always `true`.

  Customize the track, fill, thumb and endpoints with SliderTrack, SliderFill, SliderThumb and SliderRangeLabel.

- f58e5da: Show a process or connection with StatusBadge. Use StatusMenuBadge and StatusMenuItemChild with Menu to change it. Badge now keeps its default styles below responsive overrides.
- 67d7d49: Use Summary Detail to show or hide details while keeping links and other actions available in the summary.
- 2c769bb: Use Switch to apply an on or off setting immediately. Group related settings with SwitchGroup and supply translated text for required indicators.
- ae7a06f: Build Tabs and Code Block tabs from data with React Aria collections and render functions. Use a visible heading to name a tab list with `aria-labelledby`. Set `shouldForceMount={false}` to unmount inactive panels.
- 7c3b233: Use Tabs to switch between related views on the same page. Choose horizontal, full-width, fitted, vertical or inverse tabs and use `selectedKey` with `onSelectionChange` to select a view from your app.
- 0e2dc86: Use Timeline, TimelineItem and TimelineItemGroup to show events in time order, group related events and let readers open details or select a title.
- d682fd6: Show neutral, success, warning and error messages with Toast and ToastRegion. Supply translated labels and use the React Aria toast queue to control dismissal and timeouts.
- 430f42c: Use `ToggleButton` for settings that stay on or off. Replace Paste's `Button pressed` with `ToggleButton isSelected` and update the value with `onChange`.
- 3ba7a86: Use TooltipTrigger with a control and Tooltip as siblings. Pass the description as children and put shortcut groups in TooltipShortcuts. Replace useTooltipState with isOpen and onOpenChange. CodeBlock now requires translated copy labels and a link label when it opens an external page.
- c6a5b9e: Use VisualPickerRadioGroup and VisualPickerRadio to compare and select one card. Use VisualPickerCheckboxGroup and VisualPickerCheckbox to select several. Supply `i18nRequiredLabel` for a required group.

### Patch Changes

- ae3d710: Increase the contrast of `shadowBorderErrorWeak` on inverse backgrounds in the Dark theme.

## 0.2.0

### Minor Changes

- e9863f7: **Breaking:** Box and Text no longer accept Panda's `css` prop. Use style props.
- e9863f7: Box and Text accept Panda's shorthand style props, such as `p`, `px` and `mt`, with Insert's token names.

## 0.1.0

- First release, with Box, Text, and the light and dark themes.
