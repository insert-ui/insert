"use client";

import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, useContext, useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { Box } from "../box/index.ts";
import { Button, type ButtonProps } from "../button/index.ts";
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
    <Button
      _hover={{ backgroundColor: "colorBackground" }}
      borderRadius="borderRadius20"
      color="colorTextIcon"
      flexShrink={0}
      height="sizeIcon30"
      width="sizeIcon30"
      {...props}
      aria-controls={state.baseId}
      aria-expanded={state.visible}
      aria-labelledby={props["aria-label"] ? undefined : (props["aria-labelledby"] ?? labelId)}
      data-paste-element={element}
      onPress={(event) => {
        state.toggle();
        onPress?.(event);
      }}
      ref={buttonRef}
      size="reset"
      style={props.hidden ? { ...props.style, display: "none" } : props.style}
      type="button"
      variant="reset"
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
    </Button>
  );
}
