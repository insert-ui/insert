"use client";

import IconCheck from "@tabler/icons-react/icons/IconCheck";
import IconChevronLeft from "@tabler/icons-react/icons/IconChevronLeft";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type ComponentPropsWithRef, type JSX, useContext } from "react";
import { useLocale } from "react-aria/I18nProvider";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
  MenuItem as AriaItem,
  type MenuItemProps as AriaItemProps,
} from "react-aria-components/Menu";
import { cva, cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { secureExternalLink } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";

import { InMenuSection } from "./menu-section.tsx";

export type MenuItemVariant = "default" | "destructive";

const highlight = {
  backgroundColor: { base: "colorBackgroundBodyElevationPrimary" },
  color: { base: "colorTextPrimary" },
} as const;

const standard = {
  _checked: { backgroundColor: { base: "colorBackgroundBodyElevationPrimary" } },
  _focus: highlight,
  _hover: highlight,
  color: { base: "colorText" },
} as const;

const danger = { backgroundColor: { base: "colorBackgroundDestructiveWeakest" } } as const;

const destructive = {
  _focus: danger,
  _hover: danger,
  color: { base: "colorTextDestructive" },
} as const;

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: {
      backgroundColor: { base: "colorBackgroundWeaker" },
      color: { base: "colorTextWeaker" },
      cursor: { base: "not-allowed" },
    },
    _focus: { outline: { base: "none" } },
    _focusVisible: {
      boxShadow: { base: "shadowFocus" },
      outline: { base: "2px solid transparent" },
      outlineOffset: { base: "-2px" },
      position: { base: "relative" },
    },
    alignItems: { base: "center" },
    borderRadius: { base: "borderRadius30" },
    columnGap: { base: "space50" },
    cursor: { base: "pointer" },
    display: { base: "flex" },
    fontFamily: { base: "inherit" },
    fontSize: { base: "fontSize30" },
    fontWeight: { base: "fontWeightNormal" },
    justifyContent: { base: "space-between" },
    lineHeight: { base: "lineHeight30" },
    marginX: { base: "space20" },
    marginY: { base: "space10" },
    overflowWrap: { base: "anywhere" },
    paddingInlineEnd: { base: "space70" },
    paddingInlineStart: { base: "space70" },
    paddingY: { base: "space30" },
    textAlign: { base: "start" },
    textDecoration: { base: "none" },
  },
  variants: {
    grouped: { true: { paddingInlineStart: { base: "space90" } } },
    variant: {
      default: standard,
      destructive,
    },
  },
});

type ItemProps = Omit<ComponentPropsWithRef<typeof AriaItem>, "className"> & {
  className?: string;
  itemClassName?: AriaItemProps["className"];
};

function ItemElement({ className, itemClassName, ...props }: ItemProps): JSX.Element {
  return (
    <AriaItem
      {...props}
      className={composeRenderProps(itemClassName, (name) => cx(className, name))}
    />
  );
}

const Item = /* @__PURE__ */ styled(Box<typeof ItemElement>, styles);

export type MenuItemProps = Omit<BoxProps<typeof AriaItem>, "as" | "className"> &
  Pick<AriaItemProps, "className"> & {
    "aria-keyshortcuts"?: string;
    variant?: MenuItemVariant;
  };

function isLabel(value: MenuItemProps["children"]): value is string {
  return typeof value === "string";
}

function SubmenuIcon(): JSX.Element {
  const { direction } = useLocale();

  return <Icon decorative icon={direction === "rtl" ? IconChevronLeft : IconChevronRight} />;
}

export function MenuItem({
  "aria-keyshortcuts": shortcuts,
  children,
  className,
  href,
  render,
  textValue,
  variant = "default",
  ...props
}: MenuItemProps): JSX.Element | null {
  const grouped = useContext(InMenuSection);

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
      as={ItemElement}
      grouped={grouped}
      href={href}
      itemClassName={className}
      textValue={textValue ?? (isLabel(children) ? children : undefined)}
      variant={variant}
    >
      {composeRenderProps(children, (content, state) => (
        <>
          {content}
          {state.hasSubmenu && <SubmenuIcon />}
          {state.selectionMode !== "none" && (
            <Icon
              color={state.isDisabled || variant === "destructive" ? undefined : "colorTextPrimary"}
              decorative
              icon={IconCheck}
              visibility={state.isSelected ? "visible" : "hidden"}
            />
          )}
        </>
      ))}
    </Item>
  );
}
