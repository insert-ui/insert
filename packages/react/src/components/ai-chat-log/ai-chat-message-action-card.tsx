"use client";

import { type JSX } from "react";
import { Box } from "../box/index.ts";
import { type Part } from "./context.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";

const rootStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "flex-start",
    backgroundColor: "colorBackgroundBody",
    borderRadius: "borderRadius30",
    boxShadow: "shadowBorderWeaker",
    color: "colorTextIcon",
    columnGap: "space30",
    display: "inline-flex",
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight30",
    paddingX: "space30",
    paddingY: "space20",
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, rootStyles);

export type AIChatMessageActionCardProps = Part & { "aria-label": string };

export function AIChatMessageActionCard({
  element = "AI_CHAT_MESSAGE_ACTION_CARD",
  ...props
}: AIChatMessageActionCardProps): JSX.Element {
  return <Root {...props} data-paste-element={element} role="group" />;
}
