"use client";

import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, useContext, useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { ActionElement } from "../button/button-element.tsx";
import type { ButtonProps } from "../button/index.ts";
import { useDisclosureContext } from "../disclosure/disclosure.tsx";
import { Icon } from "../icon/index.ts";
import { SummaryLabelContext } from "./summary-detail.tsx";

export type SummaryDetailToggleButtonProps = Omit<
  Extract<ButtonProps, { as?: "button" }>,
  | "aria-controls"
  | "aria-expanded"
  | "as"
  | "children"
  | "fullWidth"
  | "loading"
  | "size"
  | "type"
  | "variant"
> & { "aria-controls"?: never; "aria-expanded"?: never; children?: never; element?: string };

const Toggle = /* @__PURE__ */ styled(Box<typeof ActionElement>, {
  base: {
    _disabled: { color: { base: "colorTextWeaker" }, cursor: { base: "not-allowed" } },
    _focus: { boxShadow: { base: "shadowFocus" } },
    _hover: { backgroundColor: { base: "colorBackground" } },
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
  element = "SUMMARY_DETAIL_TOGGLE_BUTTON",
  onPress,
  ref,
  ...props
}: SummaryDetailToggleButtonProps): JSX.Element {
  const labelId = useContext(SummaryLabelContext);
  const { state, trigger } = useDisclosureContext();
  const buttonRef = useMemo(() => mergeRefs(trigger, ref), [trigger, ref]);

  return (
    <Toggle
      {...props}
      aria-controls={state.baseId}
      aria-expanded={state.visible}
      aria-labelledby={props["aria-label"] ? undefined : (props["aria-labelledby"] ?? labelId)}
      as={ActionElement}
      data-paste-element={element}
      isPending={false}
      onPress={(event) => {
        state.toggle();
        onPress?.(event);
      }}
      ref={buttonRef}
      style={props.hidden ? { ...props.style, display: "none" } : props.style}
      type="button"
    >
      <Box
        as="span"
        data-paste-element={element + "_ICON_WRAPPER"}
        display="flex"
        transform={state.visible ? "rotate(90deg)" : "rotate(0deg)"}
      >
        <Icon
          data-paste-element={element + "_ICON"}
          decorative
          icon={IconChevronRight}
          size="sizeIcon30"
        />
      </Box>
    </Toggle>
  );
}
