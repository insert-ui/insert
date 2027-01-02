import type { ListBoxItemRenderProps } from "react-aria-components/ListBox";
import type { SystemStyleObject } from "../../../styled-system/types/system.d.ts";
import { css, cva } from "../../../styled-system/css/index.js";

const pillStyles = /* @__PURE__ */ cva({
  base: {
    _focus: { boxShadow: "shadowFocus" },
    "&:focus-visible": { outline: "2px solid transparent" },
    "&:focus:hover": { boxShadow: "shadowFocus" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    "& > :not([data-close])": { minWidth: "size0", overflow: "hidden", textOverflow: "ellipsis" },
    alignItems: "center",
    border: "none",
    borderRadius: "borderRadiusPill",
    columnGap: "space20",
    cursor: "default",
    display: "inline-flex",
    fontFamily: "inherit",
    fontWeight: "fontWeightMedium",
    margin: "space0",
    maxWidth: "[100%]",
    minWidth: "size0",
    outline: "2px solid transparent",
    paddingBlock: "space0",
    paddingInlineEnd: "space30",
    paddingInlineStart: "space30",
    position: "relative",
    whiteSpace: "nowrap",
  },
  compoundVariants: [
    { css: { paddingInlineEnd: "space90" }, dismissible: true, pillSize: "large" },
    {
      css: {
        _hover: { boxShadow: "shadowBorderPrimaryStronger", color: "colorTextPrimaryStronger" },
      },
      interactive: true,
      tone: "normal",
    },
    {
      css: { _hover: { boxShadow: "shadowBorderErrorStronger", color: "colorTextErrorStronger" } },
      interactive: true,
      tone: "error",
    },
    {
      css: {
        _hover: {
          backgroundColor: "colorBackgroundPrimary",
          boxShadow: "shadowBorderPrimary",
          color: "colorTextInverse",
        },
      },
      interactive: true,
      tone: "selected",
    },
    {
      css: {
        _hover: {
          backgroundColor: "colorBackgroundErrorStrongest",
          boxShadow: "shadowBorderErrorStrongest",
          color: "colorTextWeakest",
        },
      },
      interactive: true,
      tone: "selectedError",
    },
  ],
  variants: {
    dismissible: { true: { paddingInlineEnd: "space80" } },
    interactive: { true: { cursor: "pointer" } },
    pillSize: {
      default: { fontSize: "fontSize20", height: "sizeIcon40" },
      large: { fontSize: "fontSize30", height: "sizeIcon50" },
    },
    tone: {
      disabled: {
        "& > *": { opacity: 0.3 },
        backgroundColor: "colorBackgroundStrong",
        boxShadow: "shadowBorderWeaker",
        color: "colorText",
        cursor: "not-allowed",
      },
      error: {
        _focus: { color: "colorTextErrorStrong" },
        backgroundColor: "colorBackgroundErrorWeakest",
        boxShadow: "shadowBorderErrorWeaker",
        color: "colorTextError",
      },
      normal: {
        backgroundColor: "colorBackgroundPrimaryWeakest",
        boxShadow: "shadowBorderPrimaryWeaker",
        color: "colorText",
      },
      selected: {
        backgroundColor: "colorBackgroundPrimaryStronger",
        boxShadow: "shadowBorderPrimaryStronger",
        color: "colorTextWeakest",
      },
      selectedError: {
        backgroundColor: "colorBackgroundError",
        boxShadow: "shadowBorderError",
        color: "colorTextInverse",
      },
    },
  },
});

export function pillClass(
  styles: SystemStyleObject,
  pillSize: "large" | "default",
  state: ListBoxItemRenderProps,
  error: boolean,
  removable: boolean,
  action: boolean,
) {
  const selectedTone = error ? "selectedError" : "selected";
  const normalTone = error ? "error" : "normal";
  const tone = state.isDisabled ? "disabled" : state.isSelected ? selectedTone : normalTone;

  return css(
    pillStyles.raw({
      dismissible: removable && !state.isDisabled,
      interactive: !state.isDisabled && (state.selectionMode !== "none" || action),
      pillSize,
      tone,
    }),
    styles,
  );
}
