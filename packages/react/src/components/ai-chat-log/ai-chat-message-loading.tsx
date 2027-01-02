"use client";

import IconPlayerStop from "@tabler/icons-react/icons/IconPlayerStop";
import { type JSX, useContext, useId } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { SkeletonLoader } from "../skeleton-loader/index.ts";
import { Message, type Part } from "./context.ts";

export type AIChatMessageLoadingProps = Part & { children?: never } & (
    | { i18nAIScreenReaderText: string; i18nStopGeneratingLabel: string; onStopLoading: () => void }
    | { i18nAIScreenReaderText?: never; i18nStopGeneratingLabel?: never; onStopLoading?: never }
  );

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: "flex",
    flexDirection: "column",
    rowGap: "space40",
  },
});

export function AIChatMessageLoading({
  element = "AI_CHAT_MESSAGE_LOADING",
  i18nAIScreenReaderText,
  i18nStopGeneratingLabel,
  onStopLoading,
  ...props
}: AIChatMessageLoadingProps): JSX.Element {
  const { id } = useContext(Message);
  // Derive widths from the hydration ID so the server and client agree.
  const seed = Array.from(useId()).reduce((sum, letter) => sum + letter.charCodeAt(0), 0);

  return (
    <Root {...props} data-paste-element={element}>
      {[40 + (seed % 36), 65 + (seed % 36), 55 + (seed % 26)].map((width, index) => (
        <SkeletonLoader
          aria-hidden="true"
          data-paste-element={element + "_SKELETON"}
          height="sizeIcon30"
          key={["first", "second", "third"][index]}
          style={{ width: width + "%" }}
        />
      ))}
      {onStopLoading && (
        <Box data-paste-element={element + "_STOP_LOADING"} display="flex" justifyContent="center">
          <Button
            aria-controls={id}
            data-paste-element={element + "_STOP_BUTTON"}
            onPress={onStopLoading}
            size="rounded_small"
            variant="secondary"
          >
            <Icon decorative icon={IconPlayerStop} />
            {i18nStopGeneratingLabel} <ScreenReaderOnly>{i18nAIScreenReaderText}</ScreenReaderOnly>
          </Button>
        </Box>
      )}
    </Root>
  );
}
