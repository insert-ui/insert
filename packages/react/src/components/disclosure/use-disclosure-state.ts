"use client";

import { useCallback, useId, useRef, useState } from "react";

export interface DisclosureInitialState {
  animated?: boolean | number;
  baseId?: string;
  visible?: boolean;
}

// A symbol survives object spread when an app replaces visible without adding a public setter.
export const startAnimation = Symbol("startAnimation");

export function useDisclosureState(initial: DisclosureInitialState = {}): DisclosureStateReturn {
  return useDisclosureModel(initial);
}

function useDisclosureModel(initial: DisclosureInitialState) {
  const id = useId();
  const [baseId, setBaseId] = useState(initial.baseId ?? id);
  const [visible, setVisible] = useState(initial.visible ?? false);
  const [animated, setAnimated] = useState(initial.animated ?? false);
  const [animating, setAnimating] = useState(false);
  const unstable_idCountRef = useRef(0);
  const [previous, setPrevious] = useState(visible);
  const stopAnimation = useCallback(() => setAnimating(false), []);

  if (previous !== visible) {
    setPrevious(visible);
    setAnimating(Boolean(animated));
  }

  return {
    animated,
    animating,
    baseId,
    hide: () => setVisible(false),
    setAnimated,
    setBaseId,
    setVisible,
    show: () => setVisible(true),
    [startAnimation]: setAnimating,
    stopAnimation,
    toggle: () => setVisible((value) => !value),
    unstable_idCountRef,
    visible,
  };
}

export type DisclosureStateReturn = Omit<
  ReturnType<typeof useDisclosureModel>,
  typeof startAnimation
>;
