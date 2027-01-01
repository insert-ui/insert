import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { type AnchorProps, Anchor } from "../anchor/index.ts";
import { Box } from "../box/index.ts";
import { Text, type TextProps } from "../text/index.ts";

type UnlinkedItem = Omit<TextProps<"span">, "as" | "children"> & {
  children: NonNullable<ReactNode>;
  href?: never;
};

export type BreadcrumbItemProps = (AnchorProps | UnlinkedItem) & { last?: boolean };

const Item = /* @__PURE__ */ styled(Box<"li">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    display: "inline-flex",
    fontSize: "fontSize20",
    lineHeight: "lineHeight20",
    maxWidth: "[100%]",
    overflowWrap: "anywhere",
  },
});

const Slash = /* @__PURE__ */ styled(Text<"span">, {
  base: {
    color: "colorTextWeak",
    fontSize: "fontSize20",
    "li:not(:has(~ li:not([hidden]))) > &": { display: "none" },
    lineHeight: "lineHeight20",
    paddingInline: "space20",
  },
});

const Label = /* @__PURE__ */ styled(Text<"span">, {
  base: {
    color: { base: "colorTextWeak" },
    fontSize: { base: "fontSize20" },
    lineHeight: { base: "lineHeight20" },
  },
});

export function BreadcrumbItem({ hidden, last, ...props }: BreadcrumbItemProps): JSX.Element {
  return (
    <Item as="li" hidden={hidden}>
      {props.href === undefined ? (
        <Label aria-current="page" {...props} as="span" />
      ) : (
        <Anchor {...props} />
      )}
      {!last && (
        <Slash aria-hidden="true" as="span">
          /
        </Slash>
      )}
    </Item>
  );
}
