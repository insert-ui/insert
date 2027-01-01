import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DescriptionSetListProps = Omit<BoxProps<"div">, "as">;

const inLayout = ':is(:not([hidden]), [hidden="until-found" i])';

const spacing = {
  [`:where(&:has(~ div${inLayout}))`]: { marginBottom: "space60" },
  [`:where(& > dt:has(~ dt${inLayout}), & > dd:has(~ dd${inLayout}))`]: { marginBottom: "space10" },
  [`:where(& > dt:not(:has(~ dt${inLayout})))`]: { marginBottom: "space20" },
} as const;

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    ...spacing,
  },
});

export function DescriptionListSet(props: DescriptionSetListProps): JSX.Element {
  return <Root {...props} as="div" />;
}
