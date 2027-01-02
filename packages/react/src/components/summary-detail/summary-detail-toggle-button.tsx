"use client";

import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, useContext } from "react";
import { DisclosureStateContext } from "react-aria-components/Disclosure";
import { TriggerButton, type TriggerProps } from "../disclosure/disclosure-trigger.tsx";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { SummaryLabelContext } from "./summary-detail.tsx";

export type SummaryDetailToggleButtonProps = TriggerProps;

const Toggle = /* @__PURE__ */ styled(Box<typeof TriggerButton>, {
  base: {
    _disabled: { color: { base: "colorTextWeaker" }, cursor: { base: "not-allowed" } },
    _focus: { boxShadow: { base: "shadowFocus" } },
    _hover: { backgroundColor: { base: "colorBackground" } },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: { base: "center" },
    appearance: { base: "none" },
    background: { base: "none" },
    border: { base: "none" },
    borderRadius: { base: "borderRadius20" },
    color: { base: "colorTextIcon" },
    cursor: { base: "pointer" },
    display: { base: "inline-flex" },
    flexShrink: { base: 0 },
    height: { base: "sizeIcon30" },
    justifyContent: { base: "center" },
    margin: { base: "space0" },
    outline: { base: "none" },
    padding: { base: "space0" },
    transition: {
      base: "background-color 100ms ease-in, box-shadow 100ms ease-in, color 100ms ease-in",
    },
    width: { base: "sizeIcon30" },
  },
});

export function SummaryDetailToggleButton({
  children,
  className,
  element = "SUMMARY_DETAIL_TOGGLE_BUTTON",
  ...props
}: SummaryDetailToggleButtonProps): JSX.Element {
  const labelId = useContext(SummaryLabelContext);
  const expanded = useContext(DisclosureStateContext)?.isExpanded;

  return (
    <Toggle
      {...props}
      aria-labelledby={props["aria-label"] ? undefined : (props["aria-labelledby"] ?? labelId)}
      as={TriggerButton}
      buttonClassName={className}
      data-paste-element={element}
    >
      {children ?? (
        <Box
          as="span"
          data-paste-element={element + "_ICON_WRAPPER"}
          display="flex"
          transform={expanded ? "rotate(90deg)" : "rotate(0deg)"}
        >
          <Icon
            data-paste-element={element + "_ICON"}
            decorative
            icon={IconChevronRight}
            size="sizeIcon30"
          />
        </Box>
      )}
    </Toggle>
  );
}
