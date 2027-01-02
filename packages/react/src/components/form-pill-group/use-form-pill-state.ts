"use client";

import { useId, useRef, useState } from "react";
import type { FocusManager } from "react-aria/FocusScope";

export type FormPillInitialState = {
  baseId?: string;
  currentId?: string | null;
  rtl?: boolean;
};

export function useFormPillState(config: FormPillInitialState = {}) {
  const id = useId();
  const [currentId, setCurrentId] = useState(config.currentId);
  const manager = useRef<FocusManager | undefined>(undefined);
  const options = { accept: (node: Element) => node.hasAttribute("data-form-pill"), wrap: true };

  return {
    baseId: config.baseId ?? id,
    currentId,
    first: (): Element | null | undefined => manager.current?.focusFirst(options),
    last: (): Element | null | undefined => manager.current?.focusLast(options),
    manager,
    move: (target: string): Element | null | undefined =>
      manager.current?.focusFirst({ accept: (node) => options.accept(node) && node.id === target }),
    next: (): Element | null | undefined => manager.current?.focusNext(options),
    previous: (): Element | null | undefined => manager.current?.focusPrevious(options),
    rtl: config.rtl,
    setCurrentId,
  };
}

export type FormPillStateReturn = ReturnType<typeof useFormPillState>;

export function splitState<P extends FormPillStateReturn>({
  baseId,
  currentId,
  first,
  last,
  manager,
  move,
  next,
  previous,
  rtl,
  setCurrentId,
  ...props
}: P) {
  return {
    props,
    state: { baseId, currentId, first, last, manager, move, next, previous, rtl, setCurrentId },
  };
}
