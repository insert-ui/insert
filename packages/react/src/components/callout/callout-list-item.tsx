import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type CalloutListItemProps = Omit<TextProps<"li">, "as"> & { element?: string };

const Root = /* @__PURE__ */ styled(Text<"li">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "inherit" },
  },
});

export function CalloutListItem({ element = "CALLOUT_LIST_ITEM", ...props }: CalloutListItemProps) {
  return <Root {...props} as="li" data-paste-element={element} />;
}
