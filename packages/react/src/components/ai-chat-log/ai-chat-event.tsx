"use client";

import { type JSX, useContext } from "react";
import { Box } from "../box/index.ts";
import { type Part, LogSize } from "./context.ts";
import { Separator } from "../separator/index.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";

const rootStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    color: "colorTextWeak",
    columnGap: "space10",
    display: "flex",
    fontSize: "fontSize20",
    fontWeight: "fontWeightMedium",
    justifyContent: "center",
  },
  variants: { large: { true: { marginY: "space50" } } },
});

const Root = /* @__PURE__ */ styled(Box<"div">, rootStyles);

export type AIChatEventProps = Part & { withSeparator?: boolean };

export function AIChatEvent({
  children,
  element = "AI_CHAT_EVENT",
  withSeparator,
  ...props
}: AIChatEventProps): JSX.Element {
  const large = useContext(LogSize) === "fullScreen";

  const rule = withSeparator && (
    <Separator aria-hidden="true" flexGrow={1} orientation="horizontal" />
  );

  return (
    <Root {...props} data-paste-element={element} large={large} role="listitem">
      {rule}
      {children}
      {rule}
    </Root>
  );
}
