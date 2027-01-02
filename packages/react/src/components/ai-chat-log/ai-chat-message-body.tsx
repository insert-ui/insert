"use client";

import { type JSX, useContext, useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { LogSize, Message, type Part, type Size } from "./context.ts";
import { useAnimatedText } from "./use-animated-text.ts";

export type AIChatMessageBodyProps = Omit<Part, "id" | "onAnimationEnd" | "onAnimationStart"> & {
  animated?: boolean;
  id?: never;
  onAnimationEnd?: () => void;
  onAnimationStart?: () => void;
  size?: Size;
  timestamp?: string;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    "& p:first-of-type": { marginTop: "space0" },
    "& p:last-of-type": { marginBottom: "space0" },
    color: "colorText",
    display: "inline-block",
    minWidth: "[0]",
    overflowWrap: "anywhere",
    whiteSpace: "pre-wrap",
  },
  variants: {
    bubble: {
      large: {
        borderRadius: "borderRadius40",
        maxWidth: "[530px]",
        paddingX: "space40",
        paddingY: "space50",
      },
      small: {
        borderRadius: "borderRadius40",
        maxWidth: "[260px]",
        paddingX: "space40",
        paddingY: "space30",
      },
    },
    large: {
      false: { fontSize: "fontSize30", lineHeight: "lineHeight30" },
      true: { fontSize: "fontSize40", lineHeight: "lineHeight40", marginBottom: "space30" },
    },
    variant: {
      agent: { backgroundColor: "colorBackgroundBody", boxShadow: "shadowElevation05" },
      bot: {
        backgroundColor: "inherit",
        borderRadius: "borderRadius0",
        maxWidth: "[100%]",
        padding: "space0",
      },
      user: { backgroundColor: "colorBackgroundWeakElevation" },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function AIChatMessageBody({
  animated = false,
  children,
  element = "AI_CHAT_MESSAGE_BODY",
  onAnimationEnd,
  onAnimationStart,
  ref,
  size,
  timestamp,
  ...props
}: AIChatMessageBodyProps): JSX.Element {
  const { id, variant } = useContext(Message);
  const large = useContext(LogSize) === "fullScreen" || size === "fullScreen";

  const { animate, busy, text } = useAnimatedText(
    children,
    animated,
    large ? 8 : 10,
    onAnimationStart,
    onAnimationEnd,
  );

  const bodyRef = useMemo(() => mergeRefs(ref, animate), [ref, animate]);

  return (
    <Root
      aria-busy={busy || undefined}
      ref={bodyRef}
      {...props}
      bubble={variant === "bot" ? undefined : large ? "large" : "small"}
      data-paste-element={element}
      id={id}
      large={large}
      variant={variant}
    >
      {text}
      {timestamp && (
        <Box
          color={variant === "user" ? "colorText" : "colorTextWeak"}
          data-paste-element={element + "_TIMESTAMP"}
          fontSize="fontSize20"
          marginTop="space30"
          textAlign={variant === "bot" ? "start" : "end"}
        >
          {timestamp}
        </Box>
      )}
    </Root>
  );
}
