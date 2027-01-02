"use client";

import IconQuoteOpen from "@tabler/icons-react/icons/IconQuoteOpen";
import { createContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";

export type BlockquoteProps = Omit<BoxProps<"div">, "as"> & { url?: string };

export const BlockquoteUrl = /* @__PURE__ */ createContext<string | undefined>(undefined);

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "flex-start" },
    columnGap: { base: "space50" },
    display: { base: "flex" },
    fontSize: { base: "fontSize30" },
    lineHeight: { base: "lineHeight30" },
    marginBottom: { base: "space70" },
    overflowWrap: { base: "anywhere" },
  },
});

export function Blockquote({ children, url, ...props }: BlockquoteProps): JSX.Element {
  return (
    <Root {...props} as="div">
      <Icon color="colorTextIcon" decorative icon={IconQuoteOpen} />
      <Box minWidth="size0">
        <BlockquoteUrl value={url}>{children}</BlockquoteUrl>
      </Box>
    </Root>
  );
}
