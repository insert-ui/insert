import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import { Children, cloneElement, isValidElement, type JSX, type ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { secureExternalLink } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon, type IconProps } from "../icon/index.ts";
import { badgeStyles, type BadgeVariants } from "./badge.styles.ts";

export type BadgeSizes = "default" | "small";

export interface BadgeBaseProps {
  children: NonNullable<ReactNode>;
  element?: string;
  size?: BadgeSizes;
  variant: (typeof BadgeVariants)[number];
}

type ElementProps<T extends "a" | "span" | "button"> = Omit<
  BoxProps<T>,
  "children" | "size" | "onClick"
>;

export type BadgeSpanProps = ElementProps<"span"> & { href?: never; onClick?: never };

export type BadgeButtonProps = ElementProps<"button"> & {
  href?: never;
  onClick: NonNullable<BoxProps<"button">["onClick"]>;
};

type BadgeAnchorProps = ElementProps<"a"> & { href: string; onClick?: never };

export type BadgeProps = BadgeBaseProps & (BadgeSpanProps | BadgeButtonProps | BadgeAnchorProps);

export function useResizeChildIcons(children: NonNullable<ReactNode>): NonNullable<ReactNode> {
  if (!Array.isArray(children)) {
    return children;
  }

  return Children.map(children, (child) =>
    isValidElement<IconProps>(child) && child.type === Icon
      ? cloneElement(child, { size: "sizeIcon10" })
      : child,
  );
}

const Label = /* @__PURE__ */ styled(Box<"span">, badgeStyles);

const Link = /* @__PURE__ */ styled(Box<"a">, badgeStyles);

const Action = /* @__PURE__ */ styled(Box<"button">, badgeStyles);

export function BadgeContent({ children, element, variant }: BadgeBaseProps): JSX.Element {
  const resized = useResizeChildIcons(children);

  return (
    <>
      {variant === "error_counter" && (
        <Icon
          data-paste-element={element + "_ICON"}
          decorative
          icon={IconAlertOctagonFilled}
          size="sizeIcon10"
        />
      )}
      {resized}
    </>
  );
}

export function Badge({
  children,
  element = "BADGE",
  size = "default",
  variant,
  ...props
}: BadgeProps): JSX.Element {
  const shared = {
    badgeSize: size,
    children: (
      <BadgeContent element={element} variant={variant}>
        {children}
      </BadgeContent>
    ),
    "data-paste-element": element,
    variant,
  };

  if (props.as === "a") {
    return <Link {...secureExternalLink(props.href)} {...props} {...shared} interaction="link" />;
  }

  if (props.as === "button") {
    return (
      <Action type="button" {...props} {...shared} buttonVariant={variant} interaction="button" />
    );
  }

  return <Label {...props} {...shared} />;
}
