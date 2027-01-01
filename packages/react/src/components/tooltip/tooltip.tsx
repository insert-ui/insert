"use client";

import { cloneElement, type JSX, type ReactElement, type Ref, useMemo, useRef } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { mergeProps } from "react-aria/mergeProps";
import { useTooltipTrigger } from "react-aria/useTooltipTrigger";
import {
  Tooltip as AriaTooltip,
  OverlayArrow,
  TooltipTriggerStateContext,
} from "react-aria-components/Tooltip";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { KeyboardKey, KeyboardKeyGroup } from "../keyboard-key/index.ts";
import { Stack } from "../stack/index.ts";
import {
  ariaPlacement,
  useTooltipState,
  type TooltipStateReturn,
  type UseTooltipInitialStateProps,
} from "./use-tooltip-state.ts";

type CommonProps = Omit<
  BoxProps,
  "as" | "children" | "id" | "ref" | "role" | "tabIndex" | "dangerouslySetInnerHTML"
> &
  UseTooltipInitialStateProps & {
    children: ReactElement<{ "aria-describedby"?: string; ref?: Ref<HTMLElement> }>;
    ref?: Ref<HTMLElement>;
    state?: TooltipStateReturn;
  };

export type TooltipProps = CommonProps & {
  actionHeader?: never;
  keyCombinationsActions?: never;
  text: string;
};

export type KeyboardKeyTooltipProps = CommonProps & {
  actionHeader?: string;
  keyCombinationsActions: ReadonlyArray<{
    disabled?: boolean;
    eventKeyCombination: ReadonlyArray<string>;
    name: string;
  }>;
  text?: never;
};

export type TooltipVariantProps = TooltipProps | KeyboardKeyTooltipProps;

const Surface = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    backgroundColor: "colorBackgroundInverseElevation",
    borderRadius: "borderRadius30",
    boxShadow: "shadowElevationInverse10",
    color: "colorTextInverse",
    fontSize: "fontSize20",
    lineHeight: "lineHeight10",
    maxWidth: "size30",
    overflowWrap: "anywhere",
    paddingX: "space50",
    paddingY: "space40",
    zIndex: "zIndex90",
  },
});

const Arrow = /* @__PURE__ */ styled(Box<typeof OverlayArrow>, {
  base: {
    '&[data-placement="bottom"]': { clipPath: "polygon(0 100%,100% 100%,50% 64%)" },
    '&[data-placement="left"]': { clipPath: "polygon(0 0,0 100%,36% 50%)" },
    '&[data-placement="right"]': { clipPath: "polygon(100% 0,100% 100%,64% 50%)" },
    '&[data-placement="top"]': { clipPath: "polygon(0 0,100% 0,50% 36%)" },
    background: "inherit",
    fontSize: "fontSize50",
    pointerEvents: "none",
    size: "[1em]",
  },
});

// React Aria stops propagation, but Escape can still dismiss a native popover.
function keepParentOpen(surface: HTMLDivElement | null) {
  if (!surface) {
    return;
  }

  function cancelDismissal(event: KeyboardEvent) {
    if (event.key === "Escape" && surface?.isConnected) {
      event.preventDefault();
    }
  }

  window.addEventListener("keydown", cancelDismissal, true);

  return () => window.removeEventListener("keydown", cancelDismissal, true);
}

export function Tooltip({
  actionHeader,
  baseId,
  children,
  closeDelay,
  delay,
  gutter,
  keyCombinationsActions,
  placement,
  ref,
  shouldFlip,
  state,
  style,
  text,
  visible,
  ...props
}: TooltipVariantProps): JSX.Element {
  const local = useTooltipState({
    baseId,
    closeDelay,
    delay,
    gutter,
    placement,
    shouldFlip,
    visible,
  });

  const tooltip = state ?? local;
  const triggerRef = useRef<HTMLElement>(null);
  const { triggerProps } = useTooltipTrigger({}, tooltip.trigger, triggerRef);

  const description =
    [children.props["aria-describedby"], tooltip.visible && tooltip.baseId]
      .filter(Boolean)
      .join(" ") || undefined;

  const mergedRef = useMemo(
    // oxlint-disable-next-line react/refs -- mergeRefs creates a callback. Only that callback reads the refs.
    () => mergeRefs(triggerRef, children.props.ref, ref),
    [children.props.ref, ref],
  );

  return (
    <>
      {cloneElement(children, {
        ...mergeProps(children.props, triggerProps, { "aria-describedby": description }),
        ref: mergedRef,
      })}
      <TooltipTriggerStateContext value={tooltip.trigger}>
        <AriaTooltip
          offset={tooltip.gutter}
          placement={ariaPlacement(tooltip.placement)}
          ref={tooltip.visible ? keepParentOpen : undefined}
          render={({ style: position, ...aria }) => (
            <Surface
              id={tooltip.baseId}
              {...mergeProps(aria, props)}
              style={{ ...position, zIndex: undefined, ...style }}
            />
          )}
          shouldFlip={tooltip.shouldFlip}
          triggerRef={triggerRef}
        >
          <Arrow as={OverlayArrow} />
          {keyCombinationsActions ? (
            <Stack gap="space40" orientation="vertical">
              {actionHeader && (
                <Box as="p" fontWeight="fontWeightSemibold" margin="space0">
                  {actionHeader}
                </Box>
              )}
              {keyCombinationsActions.map(({ disabled, eventKeyCombination, name }) => (
                <Box
                  alignItems="center"
                  display="flex"
                  flexWrap="wrap"
                  justifyContent="space-between"
                  key={name + eventKeyCombination.join("+")}
                >
                  {name && (
                    <Box as="span" marginRight="space70">
                      {name}
                    </Box>
                  )}
                  <KeyboardKeyGroup disabled={disabled} variant="inverse">
                    {eventKeyCombination.map((key) => (
                      <KeyboardKey key={key}>{key}</KeyboardKey>
                    ))}
                  </KeyboardKeyGroup>
                </Box>
              ))}
            </Stack>
          ) : (
            <Box as="span">{text}</Box>
          )}
        </AriaTooltip>
      </TooltipTriggerStateContext>
    </>
  );
}
