"use client";

import { createContext, useContext, useId, type JSX, type ReactNode } from "react";
import {
  useOverlayTriggerState,
  type OverlayTriggerProps,
  type OverlayTriggerState,
} from "react-stately/useOverlayTriggerState";

export type SideModalStateReturn = OverlayTriggerState;

export type SideModalStateReturnProps = SideModalStateReturn;

export interface SideModalContainerProps extends OverlayTriggerProps {
  children: NonNullable<ReactNode>;
  state?: SideModalStateReturn;
}

const Context = createContext<{ id: string; state: SideModalStateReturn } | null>(null);

export function useSideModalState(options: OverlayTriggerProps = {}): SideModalStateReturn {
  return useOverlayTriggerState(options);
}

export function SideModalContainer({
  children,
  state,
  ...options
}: SideModalContainerProps): JSX.Element {
  const local = useSideModalState(options);
  const id = useId();

  return <Context value={{ id, state: state ?? local }}>{children}</Context>;
}

export function useSideModalContext() {
  const context = useContext(Context);

  if (!context) {
    throw new Error("Wrap Side Modal parts in SideModalContainer.");
  }

  return context;
}
