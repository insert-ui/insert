import { cva } from "../../../styled-system/css/index.js";

const squareStart = {
  borderEndStartRadius: "borderRadius0",
  borderStartStartRadius: "borderRadius0",
} as const;

const squareEnd = {
  borderEndEndRadius: "borderRadius0",
  borderStartEndRadius: "borderRadius0",
} as const;

export const buttonStyles = /* @__PURE__ */ cva({
  base: {
    _active: { textDecoration: "none" },
    _focus: { boxShadow: "shadowFocus", textDecoration: "none" },
    _hover: { textDecoration: "none" },
    "@layer button": {
      "[data-insert-attached] > &": {
        "&:disabled": { zIndex: "zIndex0" },
        "&:focus": { zIndex: "zIndex30" },
        '&:not(:disabled, :focus):is(:hover, [aria-pressed="true"])': { zIndex: "zIndex20" },
        lg: {
          '&:has(~ [data-insert-button~="lg"])': squareEnd,
          '&:is([data-insert-button~="lg"] ~ *)': squareStart,
        },
        mdOnly: {
          '&:has(~ [data-insert-button~="md"])': squareEnd,
          '&:is([data-insert-button~="md"] ~ *)': squareStart,
        },
        smDown: {
          '&:has(~ [data-insert-button~="base"])': squareEnd,
          '&:is([data-insert-button~="base"] ~ *)': squareStart,
        },
        smOnly: {
          '&:has(~ [data-insert-button~="sm"])': squareEnd,
          '&:is([data-insert-button~="sm"] ~ *)': squareStart,
        },
        zIndex: "zIndex10",
      },
      borderRadius: "borderRadius20",
    },
    appearance: "none",
    background: "none",
    border: "none",
    display: "inline-block",
    fontFamily: "inherit",
    fontWeight: "fontWeightSemibold",
    margin: "space0",
    outline: "none",
    position: "relative",
    textDecoration: "none",
    transition: "background-color 100ms ease-in, box-shadow 100ms ease-in, color 100ms ease-in",
  },
  compoundVariants: [
    {
      css: {
        _pressed: {
          backgroundColor: "colorBackgroundErrorWeakest",
          boxShadow: "shadowBorderError",
          color: "colorTextError",
        },
        _pressed_focus: { boxShadow: "shadowFocusShadowBorder" },
      },
      state: ["toggle", "toggleLoading"],
      variant: "destructive_secondary",
    },
    {
      css: {
        _pressed: {
          backgroundColor: "colorBackgroundPrimaryWeakest",
          boxShadow: "shadowBorderPrimary",
          color: "colorTextPrimaryStrong",
        },
        _pressed_focus: { boxShadow: "shadowFocusShadowBorder" },
      },
      state: ["toggle", "toggleLoading"],
      variant: ["secondary", "secondary_icon"],
    },
    {
      css: {
        _active: { boxShadow: "shadowBorderPrimaryStrongest", color: "colorTextPrimaryStrongest" },
        _hover: { boxShadow: "shadowBorderPrimary", color: "colorTextPrimary" },
        _pressed_active: {
          boxShadow: "shadowBorderPrimaryStrongest",
          color: "colorTextPrimaryStrongest",
        },
        _pressed_hover: {
          boxShadow: "shadowBorderPrimaryStronger",
          color: "colorTextPrimaryStronger",
        },
        boxShadow: "shadowBorderWeak",
        color: "colorText",
      },
      state: "toggle",
      variant: ["secondary", "secondary_icon"],
    },
    {
      css: {
        _active: { boxShadow: "none" },
        _focus: { boxShadow: "none" },
        _focusVisible: { boxShadow: "shadowFocusShadowBorder" },
        _hover: { boxShadow: "none", color: "colorTextPrimaryStronger" },
        boxShadow: "none",
        color: "colorTextIcon",
      },
      state: "toggle",
      variant: "secondary_icon",
    },
    {
      css: {
        _active: { boxShadow: "shadowBorderErrorStrongest", color: "colorTextErrorStrongest" },
        _hover: { boxShadow: "shadowBorderError", color: "colorTextError" },
        _pressed_active: { boxShadow: "shadowBorderError", color: "colorTextError" },
        _pressed_hover: { boxShadow: "shadowBorderErrorStronger", color: "colorTextErrorStronger" },
        boxShadow: "shadowBorderWeak",
        color: "colorTextError",
      },
      state: "toggle",
      variant: "destructive_secondary",
    },
    {
      css: {
        _active: {
          backgroundColor: "colorBackgroundPrimaryWeakest",
          boxShadow: "shadowBorderPrimaryStrong",
          color: "colorTextPrimaryStrong",
        },
        _hover: {
          backgroundColor: "colorBackgroundWeakest",
          boxShadow: "shadowBorderPrimary",
          color: "colorTextPrimary",
        },
        backgroundColor: "colorBackgroundPrimary",
        boxShadow: "shadowBorderPrimary",
        color: "colorTextInverse",
      },
      state: "default",
      variant: "primary",
    },
    {
      css: {
        _active: {
          backgroundColor: "colorBackgroundPrimaryWeakest",
          boxShadow: "shadowBorderPrimaryStrong",
          color: "colorTextPrimaryStrong",
        },
        _focus: { boxShadow: "shadowFocusShadowBorder" },
        _hover: {
          backgroundColor: "colorBackgroundWeakest",
          boxShadow: "shadowBorderPrimary",
          color: "colorTextPrimary",
        },
        backgroundColor: "colorBackgroundWeakest",
        boxShadow: "shadowBorderWeak",
        color: "colorText",
      },
      state: "default",
      variant: "secondary",
    },
    {
      css: {
        _active: {
          backgroundColor: "colorBackgroundDestructiveWeakest",
          boxShadow: "shadowBorderDestructive",
          color: "colorTextDestructive",
        },
        _hover: {
          backgroundColor: "colorBackgroundBody",
          boxShadow: "shadowBorderDestructive",
          color: "colorTextDestructive",
        },
        backgroundColor: "colorBackgroundDestructive",
        boxShadow: "shadowBorderDestructive",
        color: "colorTextInverse",
      },
      state: "default",
      variant: "destructive",
    },
    {
      css: {
        _active: {
          backgroundColor: "colorBackgroundDestructiveWeakest",
          boxShadow: "shadowBorderDestructive",
          color: "colorTextDestructive",
        },
        _focus: { boxShadow: "shadowFocusShadowBorder" },
        _hover: {
          backgroundColor: "colorBackgroundWeakest",
          boxShadow: "shadowBorderDestructive",
          color: "colorTextDestructive",
        },
        backgroundColor: "colorBackgroundWeakest",
        boxShadow: "shadowBorderWeak",
        color: "colorTextDestructive",
      },
      state: "default",
      variant: "destructive_secondary",
    },
    {
      css: {
        _active: {
          backgroundColor: "colorBackgroundInverseStrong",
          boxShadow: "shadowBorderInverseStrongest",
          color: "colorTextInverse",
        },
        _focus: { boxShadow: "shadowFocusInverse" },
        _hover: {
          backgroundColor: "colorBackgroundInverseStrong",
          boxShadow: "shadowBorderInverseStronger",
          color: "colorTextInverse",
        },
        backgroundColor: "colorBackgroundInverse",
        boxShadow: "shadowBorderInverseWeaker",
        color: "colorTextInverse",
      },
      state: "default",
      variant: "inverse",
    },
    {
      css: {
        _active: { color: "colorTextPrimaryStrongest" },
        _hover: { color: "colorTextPrimaryStrongest" },
        color: "colorTextPrimary",
      },
      state: "default",
      variant: "primary_icon",
    },
    {
      css: {
        _active: { color: "colorTextPrimaryStrongest" },
        _hover: { color: "colorTextPrimaryStrongest" },
        color: "colorTextIcon",
      },
      state: "default",
      variant: "secondary_icon",
    },
    {
      css: {
        _active: { color: "colorTextDestructiveStrongest" },
        _hover: { color: "colorTextDestructiveStrongest" },
        color: "colorTextDestructive",
      },
      state: "default",
      variant: "destructive_icon",
    },
    {
      css: {
        _active: { color: "colorTextPrimaryStrongest", textDecoration: "underline" },
        _hover: { color: "colorTextPrimaryStrongest", textDecoration: "underline" },
        color: "colorTextPrimary",
        transition: "none",
      },
      state: "default",
      variant: "link",
    },
    {
      css: {
        _active: {
          color: "colorTextLinkDestructiveStrongest",
          textDecoration: "underline",
        },
        _hover: {
          color: "colorTextLinkDestructiveStrongest",
          textDecoration: "underline",
        },
        color: "colorTextLinkDestructive",
        transition: "none",
      },
      state: "default",
      variant: "destructive_link",
    },
    {
      css: {
        _active: { color: "colorTextInverseWeaker", textDecoration: "underline" },
        _focus: { boxShadow: "shadowFocusInverse" },
        _hover: { color: "colorTextInverseWeaker", textDecoration: "underline" },
        color: "colorTextInverse",
        transition: "none",
      },
      state: "default",
      variant: "inverse_link",
    },
    {
      css: { color: "inherit", fontWeight: "inherit" },
      state: ["default", "loading"],
      variant: "reset",
    },
    {
      css: {
        backgroundColor: "colorBackgroundStrong",
        boxShadow: "shadowBorderWeaker",
        color: "colorTextWeakest",
      },
      state: "disabled",
      variant: ["primary", "destructive"],
    },
    {
      css: {
        backgroundColor: "colorBackgroundBody",
        boxShadow: "shadowBorderWeaker",
      },
      state: ["loading", "toggleLoading"],
      variant: ["primary", "destructive", "secondary", "destructive_secondary"],
    },
    {
      css: {
        backgroundColor: "colorBackgroundBody",
        boxShadow: "shadowBorderWeaker",
        color: "colorTextWeaker",
      },
      state: "disabled",
      variant: ["secondary", "destructive_secondary"],
    },
    {
      css: {
        backgroundColor: "colorBackgroundInverseStrong",
        boxShadow: "shadowBorderInverseWeakest",
      },
      state: ["disabled", "loading"],
      variant: "inverse",
    },
    {
      css: { color: "colorTextWeaker" },
      state: "disabled",
      variant: ["primary_icon", "secondary_icon", "destructive_icon", "link", "destructive_link"],
    },
    {
      css: { color: "colorTextInverseWeakest" },
      state: "disabled",
      variant: ["inverse", "inverse_link"],
    },
    {
      css: { color: "colorTextInverseWeak" },
      state: "loading",
      variant: "inverse",
    },
    {
      css: { color: "colorTextInverseWeaker" },
      state: "loading",
      variant: "inverse_link",
    },
    {
      css: { fontWeight: "inherit" },
      state: "disabled",
      variant: "reset",
    },
    {
      css: { "@layer button": { borderRadius: "borderRadius20" }, textAlign: "left" },
      variant: ["link", "destructive_link", "inverse_link"],
    },
  ],
  variants: {
    fullWidth: { true: { width: "[100%]" } },
    size: {
      circle: { "@layer button": { borderRadius: "borderRadiusCircle" }, padding: "space30" },
      circle_small: { "@layer button": { borderRadius: "borderRadiusCircle" }, padding: "space20" },
      default: {
        "@layer button": { borderRadius: "borderRadius30" },
        fontSize: "fontSize30",
        lineHeight: "lineHeight20",
        paddingX: "space40",
        paddingY: "space30",
      },
      icon: { "@layer button": { borderRadius: "borderRadius30" }, padding: "space30" },
      icon_small: { "@layer button": { borderRadius: "borderRadius30" }, padding: "space20" },
      reset: { borderWidth: "borderWidth0", fontSize: "inherit", padding: "space0" },
      rounded_small: {
        "@layer button": { borderRadius: "borderRadiusPill" },
        fontSize: "fontSize30",
        lineHeight: "lineHeight20",
        paddingX: "space30",
        paddingY: "space20",
      },
      small: {
        "@layer button": { borderRadius: "borderRadius30" },
        fontSize: "fontSize30",
        lineHeight: "lineHeight20",
        paddingX: "space30",
        paddingY: "space20",
      },
    },
    state: {
      default: { _active: { boxShadow: "none" }, cursor: "pointer" },
      disabled: { cursor: "not-allowed" },
      loading: { color: "colorTextIcon", cursor: "wait" },
      toggle: {
        _focus: { boxShadow: "shadowFocusShadowBorder" },
        backgroundColor: "colorBackgroundBody",
        cursor: "pointer",
        transition: "background-color 150ms ease-in, box-shadow 150ms ease-in, color 150ms ease-in",
      },
      toggleLoading: {
        backgroundColor: "colorBackgroundBody",
        color: "colorTextIcon",
        cursor: "wait",
      },
    },
    variant: {
      destructive: {},
      destructive_icon: {},
      destructive_link: {},
      destructive_secondary: {},
      inverse: {},
      inverse_link: {},
      link: {},
      primary: {},
      primary_icon: {},
      reset: {},
      secondary: {},
      secondary_icon: {},
    },
  },
});
