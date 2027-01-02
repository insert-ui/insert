import type { JSX } from "react";
import { Header } from "react-aria-components/Header";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type MenuHeaderProps = Omit<BoxProps<typeof Header>, "as">;

const Label = /* @__PURE__ */ styled(Box<typeof Header>, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "center",
    color: "colorTextWeak",
    columnGap: "space20",
    display: "flex",
    fontSize: "fontSize20",
    fontWeight: "fontWeightBold",
    paddingInlineEnd: "space70",
    paddingInlineStart: "space70",
    paddingY: "space30",
  },
});

export function MenuHeader(props: MenuHeaderProps): JSX.Element {
  return <Label {...props} as={Header} />;
}
