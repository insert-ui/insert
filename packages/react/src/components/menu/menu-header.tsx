import type { JSX } from "react";
import { Header } from "react-aria-components/Header";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type MenuHeaderProps = Omit<BoxProps<typeof Header>, "as">;

const Label = /* @__PURE__ */ styled(Box<typeof Header>, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: { base: "center" },
    color: { base: "colorTextWeak" },
    columnGap: { base: "space20" },
    display: { base: "flex" },
    fontSize: { base: "fontSize20" },
    fontWeight: { base: "fontWeightBold" },
    paddingInlineEnd: { base: "space70" },
    paddingInlineStart: { base: "space70" },
    paddingY: { base: "space30" },
  },
});

export function MenuHeader(props: MenuHeaderProps): JSX.Element {
  return <Label {...props} as={Header} />;
}
