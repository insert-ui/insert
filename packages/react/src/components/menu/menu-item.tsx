"use client";

import IconCheck from "@tabler/icons-react/icons/IconCheck";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import type { JSX } from "react";
import { MenuItem as AriaItem } from "react-aria-components/Menu";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { secureExternalLink } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";

export type MenuItemVariant = "default" | "destructive";

const highlight = {
  backgroundColor: "colorBackgroundBodyElevationPrimary",
  color: "colorTextPrimary",
} as const;

const standard = {
  _checked: { backgroundColor: "colorBackgroundBodyElevationPrimary" },
  _focus: highlight,
  _hover: highlight,
  color: "colorText",
} as const;

const danger = { backgroundColor: "colorBackgroundDestructiveWeakest" } as const;

const destructive = { _focus: danger, _hover: danger, color: "colorTextDestructive" } as const;

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: {
      backgroundColor: "colorBackgroundWeaker",
      color: "colorTextWeaker",
      cursor: "not-allowed",
    },
    _focus: { outline: "none" },
    _focusVisible: { boxShadow: "shadowFocus", position: "relative" },
    '[role="group"] > &': { paddingInlineStart: "space90" },
    alignItems: "center",
    borderRadius: "borderRadius30",
    columnGap: "space50",
    cursor: "pointer",
    display: "flex",
    fontFamily: "inherit",
    fontSize: "fontSize30",
    fontWeight: "fontWeightNormal",
    justifyContent: "space-between",
    lineHeight: "lineHeight30",
    marginX: "space20",
    marginY: "space10",
    overflowWrap: "anywhere",
    paddingInlineEnd: "space70",
    paddingInlineStart: "space70",
    paddingY: "space30",
    textAlign: "start",
    textDecoration: "none",
  },
  variants: {
    variant: {
      default: standard,
      destructive,
    },
  },
});

const Item = /* @__PURE__ */ styled(Box<typeof AriaItem>, styles);

export type MenuItemProps = Omit<BoxProps<typeof AriaItem>, "as"> & {
  "aria-keyshortcuts"?: string;
  variant?: MenuItemVariant;
};

function isLabel(value: MenuItemProps["children"]): value is string {
  return typeof value === "string";
}

function isRenderer(
  value: MenuItemProps["children"],
): value is Exclude<MenuItemProps["children"], React.ReactNode> {
  return typeof value === "function";
}

export function MenuItem({
  "aria-keyshortcuts": shortcuts,
  children,
  href,
  render,
  textValue,
  variant = "default",
  ...props
}: MenuItemProps): JSX.Element | null {
  if (props.hidden) {
    return null;
  }

  return (
    <Item
      render={(aria, state) => {
        const attributes = { ...aria, "aria-keyshortcuts": shortcuts };

        if (render) {
          return render(attributes, state);
        }

        return "href" in attributes ? <a {...attributes} /> : <div {...attributes} />;
      }}
      {...(href && secureExternalLink(href))}
      {...props}
      as={AriaItem}
      href={href}
      textValue={textValue ?? (isLabel(children) ? children : undefined)}
      variant={variant}
    >
      {(state) => (
        <>
          {isRenderer(children) ? children(state) : children}
          {state.hasSubmenu && <Icon decorative icon={IconChevronRight} />}
          {state.selectionMode !== "none" && (
            <Icon
              color={state.isDisabled || variant === "destructive" ? undefined : "colorTextPrimary"}
              decorative
              icon={IconCheck}
              visibility={state.isSelected ? "visible" : "hidden"}
            />
          )}
        </>
      )}
    </Item>
  );
}
