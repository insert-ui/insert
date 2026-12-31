import { cva } from "../../../styled-system/css/index.js";

export const inputBoxStyles = /* @__PURE__ */ cva({
  base: {
    _focusWithin: { outline: "2px solid transparent" },
    borderRadius: "borderRadius30",
    cursor: "text",
    display: "flex",
    transition: "box-shadow 100ms ease-in",
    width: "[100%]",
  },
  compoundVariants: [
    {
      css: {
        _active: { boxShadow: "shadowBorderPrimaryStronger" },
        _focusWithin: {
          _hover: { boxShadow: "shadowFocusShadowBorder" },
          boxShadow: "shadowFocusShadowBorder",
        },
        _hover: { boxShadow: "shadowBorderPrimary" },
        backgroundColor: "colorBackgroundWeakest",
        boxShadow: "shadowBorder",
      },
      state: ["default", "readOnly", "error"],
      variant: "default",
    },
    {
      css: {
        _hover: { boxShadow: "shadowBorder" },
        backgroundColor: "colorBackground",
      },
      state: "readOnly",
      variant: "default",
    },
    {
      css: {
        _hover: { boxShadow: "shadowBorderErrorStronger" },
        boxShadow: "shadowBorderError",
      },
      state: "error",
      variant: "default",
    },
    {
      css: { backgroundColor: "colorBackground", boxShadow: "shadowBorderWeak" },
      state: "disabled",
      variant: "default",
    },
    {
      css: {
        _active: { boxShadow: "shadowBorderInverseStrongest" },
        _focusWithin: {
          _hover: { boxShadow: "shadowFocusInverse" },
          backgroundColor: "colorBackgroundInverse",
          boxShadow: "shadowFocusInverse",
        },
        _hover: { boxShadow: "shadowBorderInverseStrongest" },
        backgroundColor: "colorBackgroundInverse",
        boxShadow: "shadowBorderInverse",
      },
      state: ["default", "readOnly", "error"],
      variant: "inverse",
    },
    {
      css: {
        _active: { boxShadow: "shadowBorderInverse" },
        _hover: { boxShadow: "shadowBorderInverse" },
        backgroundColor: "colorBackgroundInverseStrong",
      },
      state: "readOnly",
      variant: "inverse",
    },
    {
      css: { _hover: { boxShadow: "shadowBorderErrorWeak" }, boxShadow: "shadowBorderErrorWeak" },
      state: "error",
      variant: "inverse",
    },
    {
      css: { backgroundColor: "colorBackgroundInverse", boxShadow: "shadowBorderInverseWeaker" },
      state: "disabled",
      variant: "inverse",
    },
  ],
  variants: {
    state: {
      default: {},
      disabled: { cursor: "not-allowed" },
      error: {},
      hidden: {},
      readOnly: {},
    },
    variant: {
      default: {},
      inverse: { color: "colorTextInverse" },
    },
  },
});
