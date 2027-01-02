import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatLogProps = Omit<BoxProps, "as"> & { element?: string };

const Root = /* @__PURE__ */ styled(Box<"div">, { base: { padding: { base: "space70" } } });

export function ChatLog({ children, element = "CHAT_LOG", ...props }: ChatLogProps): JSX.Element {
  return (
    <Root aria-live="polite" {...props} data-paste-element={element} role="log">
      <Box
        display="flex"
        flexDirection="column"
        margin="space0"
        padding="space0"
        role="list"
        rowGap="space80"
      >
        {children}
      </Box>
    </Root>
  );
}
