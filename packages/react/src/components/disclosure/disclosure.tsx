"use client";

import {
  createContext,
  type JSX,
  type ReactNode,
  type RefObject,
  useContext,
  useRef,
  useState,
} from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import {
  useDisclosureModel,
  type DisclosureInitialState,
  type DisclosureStateReturn,
} from "./use-disclosure-state.ts";

export type DisclosureVariants = "default" | "contained";

export type DisclosureProps = Omit<BoxProps, "as" | "children"> &
  DisclosureInitialState & {
    children: NonNullable<ReactNode>;
    element?: string;
    state?: DisclosureStateReturn;
    variant?: DisclosureVariants;
  };

interface DisclosureContextValue {
  contained: boolean;
  hovered: boolean;
  setHovered: (hovered: boolean) => void;
  state: DisclosureStateReturn;
  trigger: RefObject<HTMLButtonElement | null>;
}

const DisclosureContext = createContext<DisclosureContextValue | null>(null);

export function useDisclosureContext(): DisclosureContextValue {
  const context = useContext(DisclosureContext);

  if (!context) {
    throw new Error("Wrap DisclosureHeading and DisclosureContent in Disclosure.");
  }

  return context;
}

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none" } },
});

export function Disclosure({
  animated = true,
  baseId,
  children,
  element = "DISCLOSURE",
  state,
  variant = "default",
  visible,
  ...props
}: DisclosureProps): JSX.Element {
  const internal = useDisclosureModel({ animated, baseId, visible }, state);
  const trigger = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  return (
    <DisclosureContext
      value={{
        contained: variant === "contained",
        hovered,
        setHovered,
        state:
          state && internal.animating
            ? { ...state, animating: true, stopAnimation: internal.stopAnimation }
            : (state ?? internal),
        trigger,
      }}
    >
      <Root {...props} data-paste-element={element}>
        {children}
      </Root>
    </DisclosureContext>
  );
}
