"use client";

import { useId, useState } from "react";
import type { Placement } from "react-aria/useOverlayPosition";
import { useTooltipTriggerState } from "react-stately/useTooltipTriggerState";

const alignments = {
  "bottom-end": "bottom end",
  "bottom-start": "bottom start",
  "left-end": "left bottom",
  "left-start": "left top",
  "right-end": "right bottom",
  "right-start": "right top",
  "top-end": "top end",
  "top-start": "top start",
} satisfies Record<string, Placement>;

export interface UseTooltipInitialStateProps {
  baseId?: string;
  closeDelay?: number;
  delay?: number;
  gutter?: number;
  placement?: Placement | keyof typeof alignments;
  shouldFlip?: boolean;
  visible?: boolean;
}

export function useTooltipState({
  baseId: initialId,
  closeDelay,
  delay = 0,
  gutter = 12,
  placement: initialPlacement = "top",
  shouldFlip = true,
  visible = false,
}: UseTooltipInitialStateProps = {}) {
  const id = useId();
  const [baseId, setBaseId] = useState(initialId ?? id);
  const [placement, place] = useState(initialPlacement);
  const trigger = useTooltipTriggerState({ closeDelay, defaultOpen: visible, delay });
  const show = () => trigger.open(true);
  const hide = () => trigger.close(true);
  const setVisible = (next: boolean) => (next ? show() : hide());

  return {
    baseId,
    gutter,
    hide,
    place,
    placement,
    setBaseId,
    setVisible,
    shouldFlip,
    show,
    toggle: () => setVisible(!trigger.isOpen),
    trigger,
    visible: trigger.isOpen,
  };
}

export type TooltipStateReturn = ReturnType<typeof useTooltipState>;

export type UseTooltipStateReturnProps = TooltipStateReturn;

function isAligned(
  placement: TooltipStateReturn["placement"],
): placement is keyof typeof alignments {
  return Object.hasOwn(alignments, placement);
}

export function ariaPlacement(placement: TooltipStateReturn["placement"]): Placement {
  return isAligned(placement) ? alignments[placement] : placement;
}
