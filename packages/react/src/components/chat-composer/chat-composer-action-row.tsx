import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatComposerActionRowProps = Omit<BoxProps, "as"> & { element?: string };

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignSelf: { base: "end" },
    columnGap: { base: "space30" },
    display: { base: "inline-flex" },
    gridColumn: { base: "1 / -1" },
    gridRow: { base: "2" },
    padding: { base: "space30" },
    paddingInlineEnd: { base: "space20" },
  },
});

export function ChatComposerActionRow({
  element = "CHAT_COMPOSER_ACTION_ROW",
  ...props
}: ChatComposerActionRowProps): JSX.Element {
  return <Root {...props} data-paste-element={element} role="group" />;
}
