import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatEventProps = Omit<BoxProps, "as"> & { element?: string };

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    color: { base: "colorTextWeak" },
    fontSize: { base: "fontSize20" },
    fontWeight: { base: "fontWeightMedium" },
    lineHeight: { base: "lineHeight20" },
    textAlign: { base: "center" },
  },
});

export function ChatEvent({ element = "CHAT_EVENT", ...props }: ChatEventProps): JSX.Element {
  return <Root {...props} data-paste-element={element} role="listitem" />;
}
