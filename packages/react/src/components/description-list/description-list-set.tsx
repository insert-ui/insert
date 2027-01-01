import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DescriptionSetListProps = Omit<BoxProps<"div">, "as">;

const spacing = {
  ":where(&:not(:last-of-type))": { marginBottom: "space60" },
  ":where(& > dt:last-of-type)": { marginBottom: "space20" },
  ":where(& > dt:not(:last-of-type), & > dd:not(:last-of-type))": { marginBottom: "space10" },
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
