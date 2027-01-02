"use client";

import { type JSX, type ReactNode } from "react";
import { Box } from "../box/index.ts";
import { type Part } from "./context.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";

const rootStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    fontWeight: "fontWeightMedium",
    gap: "space40",
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, rootStyles);

export type AIChatMessageActionGroupProps = Part & { children: NonNullable<ReactNode> };

export function AIChatMessageActionGroup({
  element = "AI_CHAT_MESSAGE_ACTION_GROUP",
  ...props
}: AIChatMessageActionGroupProps): JSX.Element {
  return <Root {...props} data-paste-element={element} />;
}
