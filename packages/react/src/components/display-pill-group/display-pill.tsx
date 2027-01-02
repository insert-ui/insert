import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { isObject } from "../../../styled-system/helpers.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { secureExternalLink } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";

type LinkedPillProps = Omit<BoxProps<"a">, "as"> & { href: string };

type StaticPillProps = Omit<BoxProps, "as"> &
  Partial<Record<Exclude<keyof BoxProps<"a">, keyof BoxProps>, never>>;

export type DisplayPillProps = { element?: string } & (StaticPillProps | LinkedPillProps);

function hasDestination(props: DisplayPillProps): props is LinkedPillProps {
  return Boolean(props.href);
}

const pillStyles = /* @__PURE__ */ cva({
  base: {
    _focus: { boxShadow: "shadowFocus", outline: "2px solid transparent", textDecoration: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "center",
    backgroundColor: "colorBackgroundWeak",
    borderRadius: "borderRadiusPill",
    boxShadow: "shadowBorderWeaker",
    color: "colorTextWeak",
    columnGap: "space20",
    display: "flex",
    fontSize: "fontSize20",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight10",
    overflowWrap: "anywhere",
    paddingX: "space30",
    paddingY: "space20",
  },
  variants: {
    linked: {
      false: { cursor: "default" },
      true: {
        _hover: {
          backgroundColor: "colorBackground",
          boxShadow: "shadowBorder",
          textDecoration: "none",
        },
        cursor: "pointer",
      },
    },
  },
});

const Item = /* @__PURE__ */ styled(Box<"li">, {
  base: {
    '&:has(> [hidden]:not([hidden="until-found" i]))': { display: "none!" },
    listStyleType: "none",
    minWidth: "size0",
  },
});

const Label = /* @__PURE__ */ styled(Box<"div">, pillStyles);

const Link = /* @__PURE__ */ styled(Box<"a">, pillStyles);

export function DisplayPill({ element = "DISPLAY_PILL", ...props }: DisplayPillProps): JSX.Element {
  const display = props.style?.display || props.display;

  const groupHover = props.style?.display
    ? undefined
    : (props._groupHover?.display ?? (isObject(display) ? display._groupHover : undefined));

  const [base, sm, md, lg] = isObject(display)
    ? [display.base, display.sm, display.md, display.lg]
    : [display].flat();

  return (
    <Item
      as="li"
      display={{
        _groupHover: groupHover == null ? undefined : groupHover === "none" ? "none" : "list-item",
        base: base === "none" ? "none" : undefined,
        lg: lg == null ? undefined : lg === "none" ? "none" : "list-item",
        md: md == null ? undefined : md === "none" ? "none" : "list-item",
        sm: sm == null ? undefined : sm === "none" ? "none" : "list-item",
      }}
    >
      {hasDestination(props) ? (
        <Link
          {...secureExternalLink(props.href)}
          {...props}
          as="a"
          data-paste-element={element}
          linked
        />
      ) : (
        <Label
          {...props}
          {...{ href: undefined }}
          as="div"
          data-paste-element={element}
          linked={false}
        />
      )}
    </Item>
  );
}
