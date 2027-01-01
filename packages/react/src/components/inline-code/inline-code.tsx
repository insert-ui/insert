import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type InlineCodeProps = Omit<BoxProps<"code">, "as"> & {
  children: ReactNode;
};

const Code = /* @__PURE__ */ styled(Box<"code">, {
  base: {
    backgroundColor: { base: "colorBackgroundWeak" },
    borderColor: { base: "colorBorderWeak" },
    borderRadius: { base: "borderRadius20" },
    borderStyle: { base: "solid" },
    borderWidth: { base: "borderWidth10" },
    color: { base: "inherit" },
    fontFamily: { base: "fontFamilyCode" },
    fontSize: { base: "inherit" },
    lineHeight: { base: "inherit" },
    overflowWrap: { base: "anywhere" },
    paddingX: { base: "space20" },
  },
});

export function InlineCode(props: InlineCodeProps): JSX.Element {
  return <Code {...props} as="code" />;
}
