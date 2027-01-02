"use client";

import { type JSX } from "react";
import { Box } from "../box/index.ts";
import { type Part, type Size, LogSize } from "./context.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";

const rootStyles = /* @__PURE__ */ cva({
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none" }, paddingY: "space70" },
});

const Root = /* @__PURE__ */ styled(Box<"div">, rootStyles);

export type AIChatLogProps = Part & { size?: Size };

export function AIChatLog({
  children,
  element = "AI_CHAT_LOG",
  size = "default",
  ...props
}: AIChatLogProps): JSX.Element {
  return (
    <LogSize value={size}>
      <Root aria-live="polite" {...props} data-paste-element={element} role="log">
        <Box
          data-paste-element={element + "_LIST"}
          display="flex"
          flexDirection="column"
          role="list"
          rowGap="space70"
        >
          {children}
        </Box>
      </Root>
    </LogSize>
  );
}
