// Adapted from Twilio Paste 080ab853ecbe94008f8337c68d917d4e1f637d85. See tokens/LICENSE.
/**
 * The selectors are based on [WAI-ARIA state properties](https://www.w3.org/WAI/PF/aria-1.1/states_and_properties) and common CSS Selectors
 * Based on the excellent work done in https://github.com/chakra-ui/chakra-ui
 */
export const states = {
  __moz_focus_inner: "&::-moz-focus-inner",
  __webkit_calendar_picker_indicator_hover: "&::-webkit-calendar-picker-indicator:hover",
  __webkit_datetime_edit: "&::-webkit-datetime-edit",
  __webkit_inner_spin_button: "&::-webkit-inner-spin-button",
  __webkit_outer_spin_button: "&::-webkit-outer-spin-button",
  _active: "&:active, &[data-pressed], &[data-active=true]",
  _after: "&:after",
  _before: "&:before",
  _checked: "&:checked, &[aria-checked=true]",
  _checked_hover: "&:checked:hover, &[aria-checked=true]:hover",
  _disabled:
    "&:disabled, &:disabled:focus, &:disabled:hover, &[aria-disabled=true], &[aria-disabled=true]:focus, &[aria-disabled=true]:hover",
  _disabled_focus: "&:disabled:focus,&[aria-disabled=true]:focus",
  _disabled_focus_after: "&:disabled:focus:after, &[aria-disabled=true]:focus:after",
  _even: "&:nth-of-type(even)",
  _expanded: "&[aria-expanded=true]",
  _first: "&:first-of-type",
  _focus: "&:focus",
  _focus_hover: "&:focus:hover",
  _focus_placeholder: "&:focus::placeholder",
  _focus_selected_after: "&[aria-selected=true]:focus:after",
  _focus_selected_hover_after: "&[aria-selected=true]:focus:hover:after",
  _focusVisible: "&:focus-visible, &[data-focus-visible]",
  _focusWithin: "&:focus-within",
  _grabbed: "&[aria-grabbed=true]",
  _groupHover: "[role=group]:hover &",
  // React Aria sets data-hovered for a mouse, but not for touch or a disabled control. A tap leaves
  // :hover on, so elements with data-rac ignore it. Panda sorts hover after active if this is one selector.
  _hover: {
    "&:hover, &[data-hovered]": {
      "&:where(:not(:disabled, [aria-disabled=true], [data-rac]:not([data-hovered])))":
        "@slot" as const,
    },
  },
  _invalid: "&:invalid, &[aria-invalid=true]",
  _last: "&:last-of-type",
  _mixed: "&:indeterminate, &[aria-checked=mixed]",
  _notFirst: "&:not(:first-of-type)",
  _notLast: "&:not(:last-of-type)",
  _odd: "&:nth-of-type(odd)",
  _placeholder: "&::placeholder",
  _pressed: "&[aria-pressed=true]",
  _pressed_active: "&[aria-pressed=true]:active, &[aria-pressed=true][data-active=true]",
  _pressed_disabled: "&[aria-pressed=true]:disabled, &[aria-pressed=true][aria-disabled=true]",
  _pressed_focus: "&[aria-pressed=true]:focus",
  _pressed_hover: "&[aria-pressed=true]:hover",
  _readOnly: "&[aria-readonly=true], &[readonly]",
  _selected: "&[aria-selected=true]",
  _selected_after: "&[aria-selected=true]:after",
  _selected_focus: "&[aria-selected=true]:focus",
  _selected_focusVisible: "&[aria-selected=true]:focus-visible",
  _selected_hover: "&[aria-selected=true]:hover",
  _selected_hover_after: "&[aria-selected=true]:hover:after",
  _visited: "&:visited",
};
