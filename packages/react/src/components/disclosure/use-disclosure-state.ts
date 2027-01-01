"use client";

import { useCallback, useId, useRef, useState } from "react";

export interface DisclosureInitialState {
  animated?: boolean | number;
  baseId?: string;
  visible?: boolean;
}

export function useDisclosureState(initial: DisclosureInitialState = {}) {
  return useDisclosureModel(initial);
}

export function useDisclosureModel(
  initial: DisclosureInitialState,
  external?: DisclosureInitialState & { animating: boolean },
) {
  const id = useId();
  const [baseId, setBaseId] = useState(initial.baseId ?? id);
  const [visible, setVisible] = useState(initial.visible ?? false);
  const [animated, setAnimated] = useState(initial.animated ?? false);
  const [animating, setAnimating] = useState(false);
  const unstable_idCountRef = useRef(0);
  const resolvedVisible = external?.visible ?? visible;
  const [previous, setPrevious] = useState(resolvedVisible);
  const stopAnimation = useCallback(() => setAnimating(false), []);

  if (previous !== resolvedVisible) {
    setPrevious(resolvedVisible);
    setAnimating(!external?.animating && Boolean(external?.animated ?? animated));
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
    stopAnimation,
    toggle: () => setVisible((value) => !value),
    unstable_idCountRef,
    visible,
  };
}

export type DisclosureStateReturn = ReturnType<typeof useDisclosureState>;
