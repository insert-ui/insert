import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import type { JSX, ReactNode } from "react";
import { Badge, type BadgeProps } from "../badge/index.ts";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { Button, type ButtonProps } from "../button/index.ts";

export type MenuBadgeContentProps = Omit<
  Extract<ButtonProps, { as?: "button" }>,
  "size" | "variant" | "children" | "aria-label"
> & { children: NonNullable<ReactNode>; i18nButtonLabel: string };

export type MenuBadgeProps = MenuBadgeContentProps & { variant?: BadgeProps["variant"] };

export function MenuBadgeContent({
  children,
  i18nButtonLabel,
  ...props
}: MenuBadgeContentProps): JSX.Element {
  return (
    <Box
      alignItems="center"
      as="span"
      columnGap="space20"
      display={props.hidden ? "none" : "flex"}
      hidden={props.hidden}
    >
      {children}
      <Button {...props} aria-label={i18nButtonLabel} size="reset" variant="secondary_icon">
        <Icon decorative icon={IconChevronDown} size="sizeIcon10" />
      </Button>
    </Box>
  );
}

export function MenuBadge({ variant = "default", ...props }: MenuBadgeProps): JSX.Element {
  return (
    <Badge as="span" hidden={props.hidden} variant={variant}>
      <MenuBadgeContent {...props} />
    </Badge>
  );
}
