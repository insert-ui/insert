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
    _focusVisible: {
      boxShadow: "shadowFocus",
      outline: "2px solid transparent",
      outlineOffset: "-2px",
      position: "relative",
    },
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
    paddingInlineStart: { base: "space70" },
    paddingY: "space30",
    textAlign: "start",
    textDecoration: "none",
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
