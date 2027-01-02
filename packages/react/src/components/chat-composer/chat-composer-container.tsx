"use client";

import type { LexicalEditor } from "lexical";
import { Children, isValidElement, type JSX, useMemo, useRef, useState } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { ChatComposer, type ChatComposerProps } from "./chat-composer.tsx";
import { ComposerContext } from "./composer-context.ts";

export type ChatComposerContainerProps = Omit<BoxProps, "as"> & {
  element?: string;
  variant?: "default" | "contained";
};

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: { backgroundColor: "colorBackground", color: "colorTextWeaker" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    backgroundColor: { base: "colorBackgroundWeaker" },
    display: { base: "grid" },
    gridTemplateColumns: { base: "minmax(0, 1fr) auto" },
    maxHeight: { base: "size40" },
    overflowY: { base: "auto" },
    padding: { base: "space30" },
    width: { base: "[100%]" },
  },
  variants: {
    variant: {
      contained: {
        borderRadius: { base: "borderRadius30" },
        boxShadow: { base: "shadowElevation10" },
      },
      default: {},
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function ChatComposerContainer({
  element = "CHAT_COMPOSER_CONTAINER",
  variant = "default",
  ...props
}: ChatComposerContainerProps): JSX.Element {
  const [disabled, setDisabled] = useState(() =>
    Children.toArray(props.children).some(
      (child) =>
        isValidElement<ChatComposerProps>(child) &&
        child.type === ChatComposer &&
        (child.props.disabled ?? child.props.config.editable === false),
    ),
  );

  const editor = useRef<LexicalEditor>(null);
  const context = useMemo(() => ({ disabled, editor, setDisabled }), [disabled]);

  return (
    <ComposerContext value={context}>
      <Root {...props} aria-disabled={disabled} data-paste-element={element} variant={variant} />
    </ComposerContext>
  );
}
