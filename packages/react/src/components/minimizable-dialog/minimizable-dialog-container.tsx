"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  useOverlayTriggerState,
  type OverlayTriggerProps,
} from "react-stately/useOverlayTriggerState";

export interface UseMinimizableDialogInitialStateProps extends OverlayTriggerProps {
  minimized?: boolean;
}

export function useMinimizableDialogState({
  minimized: initial = false,
  ...options
}: UseMinimizableDialogInitialStateProps = {}) {
  const overlay = useOverlayTriggerState(options);
  const [minimized, setMinimized] = useState(initial);

  return {
    close: overlay.close,
    expand: () => setMinimized(false),
    hide: overlay.close,
    isOpen: overlay.isOpen,
    minimize: () => setMinimized(true),
    minimized,
    open: overlay.open,
    setOpen: overlay.setOpen,
    show: overlay.open,
    toggle: overlay.toggle,
    toggleMinimized: () => setMinimized((value) => !value),
  };
}

export type MinimizableDialogStateReturn = ReturnType<typeof useMinimizableDialogState>;

export interface MinimizableDialogContainerProps extends UseMinimizableDialogInitialStateProps {
  children: ReactNode;
  state?: MinimizableDialogStateReturn;
}

const Context = createContext<MinimizableDialogStateReturn | null>(null);

export function useDialogContext() {
  const context = useContext(Context);

  if (!context) {
    throw new Error("Wrap Minimizable Dialog parts in MinimizableDialogContainer.");
  }

  return context;
}

export function MinimizableDialogContainer({
  children,
  state,
  ...options
}: MinimizableDialogContainerProps) {
  const local = useMinimizableDialogState(options);

  return <Context value={state ?? local}>{children}</Context>;
}
