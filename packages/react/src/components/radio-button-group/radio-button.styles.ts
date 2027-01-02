import { cva } from "../../../styled-system/css/index.js";

export const radioButtonStyles = /* @__PURE__ */ cva({
  base: {
    _focusVisible: {
      outline: "2px solid token(borderColors.colorBorderPrimaryStrong)",
      outlineOffset: "2px",
      zIndex: "zIndex30",
    },
    "@layer button": {
      "[data-insert-attached] > &": {
        "&:has(~ label:not([hidden]))": {
          borderEndEndRadius: "borderRadius0",
          borderStartEndRadius: "borderRadius0",
        },
        "&:is(label:not([hidden]) ~ *)": {
          borderEndStartRadius: "borderRadius0",
          borderStartStartRadius: "borderRadius0",
        },
      },
      borderRadius: "borderRadius30",
    },
    "@media (forced-colors: active)": {
      "&:has(> input:disabled)": { color: "[GrayText]" },
      border: "1px solid ButtonText",
    },
    "&:has(> input:checked)": {
      _after: {
        border: "2px solid currentColor",
        borderRadius: "inherit",
        content: '""',
        inset: "0",
        pointerEvents: "none",
        position: "absolute",
      },
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    backgroundColor: "colorBackgroundBody",
    boxShadow: "shadowBorderWeak",
    columnGap: "space20",
    cursor: "pointer",
    display: "inline-flex",
    fontSize: "fontSize30",
    fontWeight: "fontWeightSemibold",
    justifyContent: "center",
    lineHeight: "lineHeight20",
    paddingX: "space40",
    paddingY: "space30",
    position: "relative",
  },
  variants: {
    tone: {
      default: {
        _active: { boxShadow: "shadowBorderPrimaryStrongest" },
        _hover: { boxShadow: "shadowBorderPrimary", color: "colorTextPrimaryStrong" },
        "&:has(> input:checked)": {
          backgroundColor: "colorBackgroundPrimaryWeakest",
          color: "colorTextPrimaryStrong",
        },
        color: "colorText",
      },
      disabled: {
        "&:has(> input:checked)": { backgroundColor: "colorBackgroundStrong" },
        boxShadow: "shadowBorderWeaker",
        color: "colorTextWeaker",
        cursor: "not-allowed",
      },
      error: {
        _active: { boxShadow: "shadowBorderErrorStrongest" },
        _hover: { boxShadow: "shadowBorderErrorStronger" },
        "&:has(> input:checked)": { backgroundColor: "colorBackgroundErrorWeakest" },
        boxShadow: "shadowBorderError",
        color: "colorTextError",
      },
    },
  },
});
