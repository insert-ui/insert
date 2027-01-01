import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type ListItemProps = Omit<TextProps<"li">, "as">;

const Item = /* @__PURE__ */ styled(Text<"li">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    fontWeight: { base: "fontWeightNormal" },
    lineHeight: { base: "lineHeight40" },
    marginBottom: { base: "space30" },
    marginTop: { base: "space30" },
  },
});

export function ListItem(props: ListItemProps): JSX.Element {
  return <Item {...props} as="li" />;
}
