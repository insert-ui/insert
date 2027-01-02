"use client";

import { type JSX, useId } from "react";
import { Box } from "../box/index.ts";
import { type Part, type AIMessageVariants, Message } from "./context.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";

const rootStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: "flex",
    flexDirection: "column",
    rowGap: "space40",
  },
  variants: { user: { true: { alignItems: "flex-end" } } },
});

const Root = /* @__PURE__ */ styled(Box<"div">, rootStyles);

export type AIChatMessageProps = Part & { variant: AIMessageVariants };

export function AIChatMessage({
  element = "AI_CHAT_MESSAGE",
  id,
  variant,
  ...props
}: AIChatMessageProps): JSX.Element {
  const generated = useId();

  return (
    <Message value={{ id: id ?? generated, variant }}>
      <Root {...props} data-paste-element={element} role="listitem" user={variant === "user"} />
    </Message>
  );
}
