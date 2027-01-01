"use client";

import { useCallback, useId, useRef, useState } from "react";

export interface DisclosureInitialState {
  animated?: boolean | number;
  baseId?: string;
  visible?: boolean;
}

export function useDisclosureState(initial: DisclosureInitialState = {}) {
  const id = useId();
  const [baseId, setBaseId] = useState(initial.baseId ?? id);
  const [visible, setVisible] = useState(initial.visible ?? false);
  const [animated, setAnimated] = useState(initial.animated ?? false);
  const [animating, setAnimating] = useState(false);
  const unstable_idCountRef = useRef(0);
  const [previous, setPrevious] = useState(visible);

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
    stopAnimation: useCallback(() => setAnimating(false), []),
    toggle: () => setVisible((value) => !value),
    unstable_idCountRef,
    visible,
  };
}

export type DisclosureStateReturn = ReturnType<typeof useDisclosureState>;
