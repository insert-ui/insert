import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type CalloutTextProps = Omit<TextProps<"p">, "as"> & { element?: string };

const Root = /* @__PURE__ */ styled(Text<"p">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "inherit" },
  },
});

export function CalloutText({ element = "CALLOUT_TEXT", ...props }: CalloutTextProps) {
  return <Root {...props} as="p" data-paste-element={element} />;
}
