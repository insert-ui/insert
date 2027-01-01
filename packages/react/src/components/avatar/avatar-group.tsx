"use client";

import { createContext, type JSX, type ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { AvatarProps } from "./avatar.tsx";

type Group = Required<Pick<AvatarProps, "size" | "variant">>;

export type AvatarGroupProps = Omit<BoxProps, "as" | "children" | "size"> &
  Group & {
    children: NonNullable<ReactNode>;
    element?: string;
  };

export const AvatarGroupContext = createContext<Group | null>(null);

const hasMembers = '&:where(:has(> :is(:not([hidden]), [hidden="until-found" i])))';

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "center" },
    display: { base: "flex" },
    flexWrap: { base: "wrap" },
  },
  variants: {
    overlap: {
      large: {
        [hasMembers]: {
          "& > *": { marginInlineEnd: "spaceNegative30" },
          paddingInlineEnd: "space30",
        },
      },
      larger: {
        [hasMembers]: {
          "& > *": { marginInlineEnd: "spaceNegative40" },
          paddingInlineEnd: "space40",
        },
      },
      largest: {
        [hasMembers]: {
          "& > *": { marginInlineEnd: "spaceNegative50" },
          paddingInlineEnd: "space50",
        },
      },
      regular: {
        [hasMembers]: {
          "& > *": { marginInlineEnd: "spaceNegative20" },
          paddingInlineEnd: "space20",
        },
      },
      small: {
        [hasMembers]: {
          "& > *": { marginInlineEnd: "spaceNegative10" },
          paddingInlineEnd: "space10",
        },
      },
    },
  },
});

const Row = /* @__PURE__ */ styled(Box<"div">, styles);

function overlap(size: Group["size"], variant: Group["variant"]) {
  if (size === "sizeIcon10" || size === "sizeIcon20" || size === "sizeIcon30") {
    return "small";
  }

  if (variant === "user") {
    if (size === "sizeIcon80" || size === "sizeIcon90") {
      return "large";
    }

    if (size === "sizeIcon100") {
      return "larger";
    }

    if (size === "sizeIcon110") {
      return "largest";
    }
  }

  return "regular";
}

export function AvatarGroup({
  element = "AVATAR_GROUP",
  size,
  variant,
  ...props
}: AvatarGroupProps): JSX.Element {
  return (
    <AvatarGroupContext value={{ size, variant }}>
      <Row {...props} data-paste-element={element} overlap={overlap(size, variant)} />
    </AvatarGroupContext>
  );
}
