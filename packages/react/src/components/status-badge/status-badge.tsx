import type { JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import {
  badgeBaseStyles,
  badgeVariantStyles,
  type BadgeSizes,
  type BadgeSpanProps,
} from "../badge/index.ts";
import { Box } from "../box/index.ts";
import { StatusObject, type StatusBadgeVariants } from "./status-object.tsx";

export type StatusBadgeProps = Omit<BadgeSpanProps, "as"> & {
  as?: "span";
  children: NonNullable<ReactNode>;
  element?: string;
  size?: BadgeSizes | "borderless";
  variant: StatusBadgeVariants;
};

const styles = /* @__PURE__ */ cva({
  base: { "@layer badge": { ...badgeBaseStyles, display: "flex" } },
  variants: {
    badgeSize: {
      borderless: { "@layer badge": { paddingX: "space0", paddingY: "space0" } },
      default: {
        "@layer badge": {
          backgroundColor: badgeVariantStyles.default.backgroundColor,
          boxShadow: badgeVariantStyles.default.boxShadow,
          paddingX: "space30",
          paddingY: "space20",
        },
      },
      small: {
        "@layer badge": {
          backgroundColor: badgeVariantStyles.default.backgroundColor,
          boxShadow: badgeVariantStyles.default.boxShadow,
          paddingX: "space20",
          paddingY: "space10",
        },
      },
    },
    tone: {
      colorTextError: { "@layer badge": { color: "colorTextError" } },
      colorTextNeutral: { "@layer badge": { color: "colorTextNeutral" } },
      colorTextSuccess: { "@layer badge": { color: "colorTextSuccess" } },
      colorTextWarning: { "@layer badge": { color: "colorTextWarning" } },
      colorTextWeak: { "@layer badge": { color: "colorTextWeak" } },
    },
  },
});

const Label = /* @__PURE__ */ styled(Box<"span">, styles);

export function StatusBadge({
  children,
  element = "STATUS_BADGE",
  size = "default",
  variant,
  ...props
}: StatusBadgeProps): JSX.Element {
  const status = StatusObject[variant];

  return (
    <Label {...props} as="span" badgeSize={size} data-paste-element={element} tone={status.color}>
      {status.icon}
      {children}
    </Label>
  );
}
