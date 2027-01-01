import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DescriptionListProps = Omit<BoxProps<"dl">, "as">;

const Root = /* @__PURE__ */ styled(Box<"dl">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    marginY: { base: "space0" },
  },
});

export function DescriptionList(props: DescriptionListProps): JSX.Element {
  return <Root {...props} as="dl" />;
}
