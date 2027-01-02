function sibling(state: string, child = "") {
  return ["checkbox", "radio", "file"]
    .map((type) => `input[type=${type}]${state} + label &[data-sibling-input=${type}]${child}`)
    .join(", ");
}

const checked = ":is(:checked, [aria-checked=mixed])";

const invalid = "[aria-invalid=true]";

const hover = ":hover:not(:disabled)";

// SiblingBox keeps Paste’s checked-only error states unless a control opts in to mixed errors.
function checkedInvalid(state = "") {
  return [
    sibling(`:checked${invalid}${state}`),
    `input[type=checkbox][aria-checked=mixed]${invalid}${state} + label &[data-sibling-input=checkbox]:where([data-mixed-invalid])`,
  ].join(", ");
}

function withInput(selector: string, state: string) {
  return `${selector}, &[data-insert-input-state]:has(> input${state})`;
}

const hoverGuard = {
  "&:where(:not(:disabled, [aria-disabled=true], [data-rac]:not([data-hovered]), [data-insert-input-state]:has(> input:disabled)))":
    "@slot" as const,
};

export const states = {
  __moz_focus_inner: "&::-moz-focus-inner",
  __webkit_calendar_picker_indicator_hover: "&::-webkit-calendar-picker-indicator:hover",
  __webkit_datetime_edit: "&::-webkit-datetime-edit",
  __webkit_inner_spin_button: "&::-webkit-inner-spin-button",
  __webkit_outer_spin_button: "&::-webkit-outer-spin-button",
  _active: "&:active, &[data-pressed], &[data-active=true]",
  _activeSibling: sibling(":active"),
  _after: "&:after",
  _before: "&:before",
  _boxChild: sibling("", " > *"),
  _checked: withInput("&:checked, &[aria-checked=true]", ":checked"),
  _checked_hover: "&:checked:hover, &[aria-checked=true]:hover",
  _checkedAndActiveSibling: sibling(`${checked}:active`),
  _checkedAndDisabledSibling: sibling(`${checked}:disabled`),
  _checkedAndFocusSibling: sibling(`${checked}:focus`),
  _checkedAndHoverSibling: sibling(`${checked}${hover}`),
  _checkedAndInvalidAndDisabledSibling: checkedInvalid(":disabled"),
  _checkedAndInvalidAndHoverSibling: checkedInvalid(hover),
  _checkedAndInvalidSibling: checkedInvalid(),
  _checkedSibling: sibling(checked),
  _checkedSiblingAndBoxChild: sibling(checked, " > *"),
  _disabled: withInput(
    "&:disabled, &:disabled:focus, &:disabled:hover, &[aria-disabled=true], &[aria-disabled=true]:focus, &[aria-disabled=true]:hover",
    ":disabled",
  ),
  _disabled_focus: "&:disabled:focus,&[aria-disabled=true]:focus",
  _disabled_focus_after: "&:disabled:focus:after, &[aria-disabled=true]:focus:after",
  _disabledSibling: sibling(":disabled"),
  _even: "&:nth-of-type(even)",
  _expanded: "&[aria-expanded=true]",
  _first: "&:first-of-type",
  _focus: withInput("&:focus", ":focus"),
  _focus_hover: "&:focus:hover",
  _focus_placeholder: "&:focus::placeholder",
  _focus_selected_after: "&[aria-selected=true]:focus:after",
  _focus_selected_hover_after: "&[aria-selected=true]:focus:hover:after",
  _focusSibling: sibling(":focus"),
  _focusVisible: withInput("&:focus-visible, &[data-focus-visible]", ":focus-visible"),
  _focusWithin: "&:focus-within",
  _grabbed: "&[aria-grabbed=true]",
  _groupHover: "[role=group]:hover &",
  _hoverSibling: sibling(`${hover}:not(:checked)`),
  _invalidAndDisabledSibling: sibling(`${invalid}:disabled`),
  _invalidAndHoverSibling: sibling(`${invalid}${hover}`),
  _invalidSibling: sibling(invalid),
  // React Aria sets data-hovered for a mouse, but not for touch or a disabled control. A tap leaves
  // :hover on, so elements with data-rac ignore it. Panda sorts hover after active if this is one selector.
  _hover: { "&:hover, &[data-hovered]": hoverGuard },
  _invalid: withInput("&:invalid, &[aria-invalid=true]", ":is(:invalid, [aria-invalid=true])"),
  _last: "&:last-of-type",
  _mixed: withInput(
    "&:indeterminate, &[aria-checked=mixed]",
    "[type=checkbox]:is(:indeterminate, [aria-checked=mixed])",
  ),
  _notFirst: "&:not(:first-of-type)",
  _notLast: "&:not(:last-of-type)",
  _odd: "&:nth-of-type(odd)",
  _placeholder: "&::placeholder",
  _pressed: "&[aria-pressed=true]",
  _pressed_active: "&[aria-pressed=true]:active, &[aria-pressed=true][data-active=true]",
  _pressed_disabled: "&[aria-pressed=true]:disabled, &[aria-pressed=true][aria-disabled=true]",
  _pressed_focus: "&[aria-pressed=true]:focus",
  _pressed_hover: {
    "&[aria-pressed=true]:hover, &[aria-pressed=true][data-hovered]": hoverGuard,
  },
  _readOnly: "&[aria-readonly=true], &[readonly]",
  _selected: "&[aria-selected=true]",
  _selected_after: "&[aria-selected=true]:after",
  _selected_focus: "&[aria-selected=true]:focus",
  _selected_focusVisible: "&[aria-selected=true]:focus-visible",
  _selected_hover: "&[aria-selected=true]:hover",
  _selected_hover_after: "&[aria-selected=true]:hover:after",
  _visited: "&:visited",
};
