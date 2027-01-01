import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type CardProps = Omit<BoxProps<"article">, "as"> & {
  fillHeight?: boolean;
  fillWidth?: boolean;
};

const cardStyles = /* @__PURE__ */ cva({
  base: {
    backgroundColor: { base: "colorBackgroundWeakest" },
    borderColor: { base: "colorBorderWeaker" },
    borderRadius: { base: "borderRadius30" },
    borderStyle: { base: "solid" },
    borderWidth: { base: "borderWidth10" },
    padding: { base: "space100" },
  },
  variants: {
    fillHeight: { true: { height: { base: "[100%]" } } },
    fillWidth: { true: { width: { base: "[100%]" } } },
  },
});

const CardRoot = /* @__PURE__ */ styled(Box<"article">, cardStyles);

export function Card(props: CardProps): JSX.Element {
  return <CardRoot {...props} as="article" />;
}
