import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatComposerActionGroupProps = Omit<BoxProps, "as"> & { element?: string };

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignSelf: { base: "end" },
    columnGap: { base: "space30" },
    display: { base: "inline-flex" },
    gridArea: { base: "1 / 2" },
    marginBottom: { base: "space30" },
    marginInlineEnd: { base: "space20" },
    marginInlineStart: { base: "space30" },
  },
});

export function ChatComposerActionGroup({
  element = "CHAT_COMPOSER_ACTION_GROUP",
  ...props
}: ChatComposerActionGroupProps): JSX.Element {
  return <Root {...props} data-paste-element={element} role="group" />;
}
