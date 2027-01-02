import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Tooltip, TooltipTrigger } from "../tooltip/index.ts";

export type FootnoteProps = Omit<BoxProps<"sup">, "as" | "children" | "dangerouslySetInnerHTML"> & {
  children: string;
  element?: string;
  tooltipText?: string;
};

const Marker = /* @__PURE__ */ styled(Box<"sup">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    "& > button": { lineHeight: "inherit" },
    backgroundColor: "colorBackgroundBodyElevation",
    borderRadius: "borderRadiusCircle",
    color: "colorTextWeak",
    display: "inline-block",
    flexShrink: 0,
    fontSize: "fontSize20",
    fontVariantNumeric: "normal",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight10",
    maxWidth: "[100%]",
    minHeight: "sizeIcon40",
    minWidth: "sizeIcon40",
    overflowWrap: "anywhere",
    textAlign: "center",
    verticalAlign: "middle",
  },
  variants: {
    interactive: {
      false: { paddingX: "space30", paddingY: "space20" },
    },
  },
});

export function Footnote({
  children,
  element = "FOOTNOTE",
  tooltipText,
  ...props
}: FootnoteProps): JSX.Element {
  return (
    <Marker as="sup" data-paste-element={element} interactive={Boolean(tooltipText)} {...props}>
      {tooltipText ? (
        <TooltipTrigger>
          <Button
            _hover={{ boxShadow: "shadowBorderWeaker" }}
            borderRadius="borderRadiusCircle"
            boxShadow="shadowBorderBottom"
            data-paste-element={`${element}_TOOLTIP_BUTTON`}
            minWidth="sizeIcon40"
            paddingX="space30"
            paddingY="space20"
            size="reset"
            variant="reset"
          >
            {children}
          </Button>
          <Tooltip data-paste-element={`${element}_TOOLTIP`}>{tooltipText}</Tooltip>
        </TooltipTrigger>
      ) : (
        children
      )}
    </Marker>
  );
}
