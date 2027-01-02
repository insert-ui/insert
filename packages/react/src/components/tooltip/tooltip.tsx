"use client";

import {
  type ComponentPropsWithRef,
  type JSX,
  useContext,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import {
  Tooltip as AriaTooltip,
  TooltipTrigger as AriaTooltipTrigger,
  type TooltipTriggerComponentProps,
  OverlayArrow,
  TooltipContext,
  TooltipTriggerStateContext,
} from "react-aria-components/Tooltip";
import { mergeRefs } from "react-aria/mergeRefs";
import { useTooltipTriggerState } from "react-stately/useTooltipTriggerState";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";

type AriaProps = ComponentPropsWithRef<typeof AriaTooltip>;

export type TooltipProps = AriaProps & Omit<StyleProps, keyof AriaProps> & { hidden?: boolean };

export type TooltipTriggerProps = TooltipTriggerComponentProps;

export function TooltipTrigger({ delay = 0, ...props }: TooltipTriggerProps): JSX.Element {
  return <AriaTooltipTrigger delay={delay} {...props} />;
}

// React Aria reads the trigger context for positioning and dismissal even for standalone tooltips.
function Standalone({
  children,
  defaultOpen,
  isOpen,
  onOpenChange,
}: Pick<AriaProps, "isOpen" | "defaultOpen" | "onOpenChange"> & {
  children: ReactNode;
}): JSX.Element {
  const state = useTooltipTriggerState({ defaultOpen, isOpen, onOpenChange });

  return <TooltipTriggerStateContext value={state}>{children}</TooltipTriggerStateContext>;
}

function Layer({ className, tooltip }: { className?: string; tooltip: AriaProps }): JSX.Element {
  const { children, className: name, ref, style, ...props } = tooltip;
  const context = useContext(TooltipContext);

  const triggerRef =
    props.triggerRef ?? (context && "triggerRef" in context ? context.triggerRef : undefined);

  const state = useContext(TooltipTriggerStateContext);
  const focusPosition = useRef<DOMRect | undefined>(undefined);

  const onOpen = useCallback(
    (node: HTMLDivElement | null) => {
      const trigger = triggerRef?.current;

      if (!node || !trigger) {
        return;
      }

      // Tab can scroll before focus and deliver the scroll event after the tooltip opens.
      if (trigger.matches(":focus")) {
        focusPosition.current = trigger.getBoundingClientRect();
      }

      const frame = requestAnimationFrame(() => {
        focusPosition.current = undefined;
      });

      // React Aria stops Escape at document capture but leaves native popover dismissal active.
      function keepParentOpen(event: KeyboardEvent) {
        if (event.key === "Escape" && trigger && event.composedPath().includes(trigger)) {
          event.preventDefault();
        }
      }

      window.addEventListener("keydown", keepParentOpen, true);

      return () => {
        cancelAnimationFrame(frame);
        focusPosition.current = undefined;
        window.removeEventListener("keydown", keepParentOpen, true);
      };
    },
    [triggerRef],
  );

  const surfaceRef = useMemo(
    () => mergeRefs(ref, state?.isOpen ? onOpen : undefined),
    [ref, state?.isOpen, onOpen],
  );

  function close(immediate?: boolean) {
    const start = focusPosition.current;

    if (immediate && start) {
      const current = triggerRef?.current?.getBoundingClientRect();

      if (current?.x === start.x && current.y === start.y) {
        return;
      }
    }

    state?.close(immediate);
  }

  return (
    <TooltipTriggerStateContext value={state && { ...state, close }}>
      <AriaTooltip
        ref={surfaceRef}
        {...props}
        className={composeRenderProps(name, (value) => cx(className, value))}
        style={composeRenderProps(style, (value) => ({ zIndex: undefined, ...value }))}
      >
        {composeRenderProps(children, (content) => (
          <>
            <Arrow as={OverlayArrow} />
            {content}
          </>
        ))}
      </AriaTooltip>
    </TooltipTriggerStateContext>
  );
}

const Surface = /* @__PURE__ */ styled(Box<typeof Layer>, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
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

export function Tooltip({ offset = 12, ...props }: TooltipProps): JSX.Element {
  const [styles, attributes] = splitCssProps(props);
  const state = useContext(TooltipTriggerStateContext);
  const { defaultOpen, isOpen, onOpenChange, ...rest } = attributes;
  const surface = <Surface {...styles} as={Layer} tooltip={{ ...rest, offset }} />;

  if (!state || isOpen != null || defaultOpen != null) {
    return (
      <Standalone defaultOpen={defaultOpen} isOpen={isOpen} onOpenChange={onOpenChange}>
        {surface}
      </Standalone>
    );
  }

  return surface;
}
