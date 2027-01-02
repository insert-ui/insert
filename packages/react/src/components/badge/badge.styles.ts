import { cva } from "../../../styled-system/css/index.js";

export const BadgeVariants = [
  "neutral",
  "warning",
  "error",
  "success",
  "new",
  "decorative10",
  "decorative20",
  "decorative30",
  "decorative40",
  "brand10",
  "brand20",
  "brand30",
  "neutral_counter",
  "error_counter",
  "default",
  "notification_counter",
  "info",
] as const;

export const badgeBaseStyles = {
  '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
  alignItems: "center",
  appearance: "none",
  borderRadius: "borderRadius20",
  borderStyle: "none",
  columnGap: "space20",
  display: "inline-flex",
  fontFamily: "inherit",
  fontSize: "fontSize20",
  fontWeight: "fontWeightSemibold",
  justifyContent: "center",
  lineHeight: "lineHeight10",
  maxWidth: "[max-content]",
  outline: "2px solid transparent",
  position: "relative",
} as const;

export const badgeVariantStyles = {
  brand10: {
    backgroundColor: "colorBackgroundBrand10",
    boxShadow: "shadowBorderBrand10",
    color: "colorTextBrand",
  },
  brand20: {
    backgroundColor: "colorBackgroundBrand20",
    boxShadow: "shadowBorderBrand20",
    color: "colorTextBrand",
  },
  brand30: {
    backgroundColor: "colorBackgroundBrand30",
    boxShadow: "shadowBorderBrand30",
    color: "colorTextBrand",
  },
  decorative10: {
    backgroundColor: "colorBackgroundDecorative10Weakest",
    boxShadow: "shadowBorderDecorative10Weaker",
    color: "colorTextDecorative10",
  },
  decorative20: {
    backgroundColor: "colorBackgroundDecorative20Weakest",
    boxShadow: "shadowBorderDecorative20Weaker",
    color: "colorTextDecorative20",
  },
  decorative30: {
    backgroundColor: "colorBackgroundDecorative30Weakest",
    boxShadow: "shadowBorderDecorative30Weaker",
    color: "colorTextDecorative30",
  },
  decorative40: {
    backgroundColor: "colorBackgroundDecorative40Weakest",
    boxShadow: "shadowBorderDecorative40Weaker",
    color: "colorTextDecorative40",
  },
  default: {
    backgroundColor: "colorBackgroundBody",
    boxShadow: "shadowBorderWeaker",
    color: "colorText",
  },
  error: {
    backgroundColor: "colorBackgroundErrorWeakest",
    boxShadow: "shadowBorderErrorWeaker",
    color: "colorTextError",
  },
  error_counter: {
    backgroundColor: "colorBackgroundErrorWeakest",
    borderRadius: "borderRadiusPill",
    boxShadow: "shadowBorderErrorWeaker",
    color: "colorTextError",
  },
  info: {
    backgroundColor: "colorBackgroundNeutralWeakest",
    boxShadow: "shadowBorderNeutralWeaker",
    color: "colorTextNeutral",
  },
  neutral: {
    backgroundColor: "colorBackgroundNeutralWeakest",
    boxShadow: "shadowBorderNeutralWeaker",
    color: "colorTextNeutral",
  },
  neutral_counter: {
    backgroundColor: "colorBackgroundNeutralWeakest",
    borderRadius: "borderRadiusPill",
    boxShadow: "shadowBorderNeutralWeaker",
    color: "colorTextNeutral",
  },
  new: {
    backgroundColor: "colorBackgroundNewWeakest",
    boxShadow: "shadowBorderNewWeaker",
    color: "colorTextNew",
  },
  notification_counter: {
    backgroundColor: "colorBackgroundNotification",
    borderRadius: "borderRadiusPill",
    boxShadow: "shadowBorderNotification",
    color: "colorTextInverse",
  },
  success: {
    backgroundColor: "colorBackgroundSuccessWeakest",
    boxShadow: "shadowBorderSuccessWeaker",
    color: "colorTextSuccess",
  },
  warning: {
    backgroundColor: "colorBackgroundWarningWeakest",
    boxShadow: "shadowBorderWarningWeaker",
    color: "colorTextWarning",
  },
} as const;

export const badgeButtonStyles = {
  brand10: {
    boxShadow: "shadowBorderBottomBrand10Strong",
  },
  brand20: {
    boxShadow: "shadowBorderBottomBrand20Strong",
  },
  brand30: {
    boxShadow: "shadowBorderBottomBrand30Strong",
  },
  decorative10: {
    boxShadow: "shadowBorderBottomDecorative10Weaker",
  },
  decorative20: {
    boxShadow: "shadowBorderBottomDecorative20Weaker",
  },
  decorative30: {
    boxShadow: "shadowBorderBottomDecorative30Weaker",
  },
  decorative40: {
    boxShadow: "shadowBorderBottomDecorative40Weaker",
  },
  default: {
    boxShadow: "shadowBorderBottomDecorative10Weaker",
  },
  error: {
    boxShadow: "shadowBorderBottomErrorWeaker",
  },
  error_counter: {
    boxShadow: "shadowBorderBottomErrorWeaker",
  },
  info: {
    boxShadow: "shadowBorderBottomNeutralWeaker",
  },
  neutral: {
    boxShadow: "shadowBorderBottomNeutralWeaker",
  },
  neutral_counter: {
    boxShadow: "shadowBorderBottomNeutralWeaker",
  },
  new: {
    boxShadow: "shadowBorderBottomNewWeaker",
  },
  notification_counter: {
    boxShadow: "shadowBorderBottomNotificationStronger",
  },
  success: {
    boxShadow: "shadowBorderBottomSuccessWeaker",
  },
  warning: {
    boxShadow: "shadowBorderBottomWarningWeaker",
  },
} as const;

const badgeAnchorStyles = {
  _focus: { boxShadow: "shadowFocus", textDecoration: "none" },
  _hover: { textDecoration: "none" },
  cursor: "pointer",
  textDecoration: "underline",
} as const;

const buttonStates = {
  _disabled: { cursor: "not-allowed" },
  _focus: { boxShadow: "shadowFocus", top: "[1px]" },
  _hover: { boxShadow: "none", top: "[1px]" },
  cursor: "pointer",
} as const;

export function getBadgeButtonStyles(variant: (typeof BadgeVariants)[number]) {
  return { ...badgeButtonStyles[variant], ...buttonStates };
}

export const badgeStyles = /* @__PURE__ */ cva({
  base: { "@layer badge": badgeBaseStyles },
  variants: {
    badgeSize: {
      default: { "@layer badge": { minWidth: "size0", paddingX: "space30", paddingY: "space20" } },
      small: {
        "@layer badge": { minWidth: "sizeBase50", paddingX: "space20", paddingY: "space10" },
      },
    },
    buttonVariant: {
      brand10: { "@layer badge": badgeButtonStyles.brand10 },
      brand20: { "@layer badge": badgeButtonStyles.brand20 },
      brand30: { "@layer badge": badgeButtonStyles.brand30 },
      decorative10: { "@layer badge": badgeButtonStyles.decorative10 },
      decorative20: { "@layer badge": badgeButtonStyles.decorative20 },
      decorative30: { "@layer badge": badgeButtonStyles.decorative30 },
      decorative40: { "@layer badge": badgeButtonStyles.decorative40 },
      default: { "@layer badge": badgeButtonStyles.default },
      error: { "@layer badge": badgeButtonStyles.error },
      error_counter: { "@layer badge": badgeButtonStyles.error_counter },
      info: { "@layer badge": badgeButtonStyles.info },
      neutral: { "@layer badge": badgeButtonStyles.neutral },
      neutral_counter: { "@layer badge": badgeButtonStyles.neutral_counter },
      new: { "@layer badge": badgeButtonStyles.new },
      notification_counter: { "@layer badge": badgeButtonStyles.notification_counter },
      success: { "@layer badge": badgeButtonStyles.success },
      warning: { "@layer badge": badgeButtonStyles.warning },
    },
    interaction: { button: buttonStates, link: badgeAnchorStyles },
    variant: {
      brand10: { "@layer badge": badgeVariantStyles.brand10 },
      brand20: { "@layer badge": badgeVariantStyles.brand20 },
      brand30: { "@layer badge": badgeVariantStyles.brand30 },
      decorative10: { "@layer badge": badgeVariantStyles.decorative10 },
      decorative20: { "@layer badge": badgeVariantStyles.decorative20 },
      decorative30: { "@layer badge": badgeVariantStyles.decorative30 },
      decorative40: { "@layer badge": badgeVariantStyles.decorative40 },
      default: { "@layer badge": badgeVariantStyles.default },
      error: { "@layer badge": badgeVariantStyles.error },
      error_counter: { "@layer badge": badgeVariantStyles.error_counter },
      info: { "@layer badge": badgeVariantStyles.info },
      neutral: { "@layer badge": badgeVariantStyles.neutral },
      neutral_counter: { "@layer badge": badgeVariantStyles.neutral_counter },
      new: { "@layer badge": badgeVariantStyles.new },
      notification_counter: { "@layer badge": badgeVariantStyles.notification_counter },
      success: { "@layer badge": badgeVariantStyles.success },
      warning: { "@layer badge": badgeVariantStyles.warning },
    },
  },
});
