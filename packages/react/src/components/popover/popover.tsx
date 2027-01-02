"use client";

import type { ComponentPropsWithRef, JSX } from "react";
import { OverlayTriggerStateContext } from "react-aria-components/Dialog";
import { useOverlayTriggerState } from "react-stately/useOverlayTriggerState";
import { Popover as AriaPopover } from "react-aria-components/Popover";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";
import { HiddenDialog } from "../modal/hidden-dialog.tsx";

type AriaProps = ComponentPropsWithRef<typeof AriaPopover>;

export type PopoverProps = AriaProps & Omit<StyleProps, keyof AriaProps> & { hidden?: boolean };

// Panda also defines offset and maxHeight. React Aria needs both values in pixels.
type PositionProps = Pick<AriaProps, "className" | "offset" | "maxHeight">;

type LayerProps = Omit<AriaProps, keyof PositionProps> & {
  className?: string;
  positioning: PositionProps;
};

// A standalone Popover keeps its state private. Share it with Dialog so slot="close" works.
function Standalone({ defaultOpen, isOpen, onOpenChange, ...props }: AriaProps): JSX.Element {
  const state = useOverlayTriggerState({ defaultOpen, isOpen, onOpenChange });

  return (
    <OverlayTriggerStateContext value={state}>
      <AriaPopover {...props} />
    </OverlayTriggerStateContext>
  );
}

function Layer({ className, positioning, ...props }: LayerProps): JSX.Element {
  const Component = props.isOpen != null || props.defaultOpen != null ? Standalone : AriaPopover;

  return (
    <Component
      {...props}
      {...positioning}
      className={composeRenderProps(positioning.className, (name) => cx(className, name))}
    />
  );
}

const Positioned = /* @__PURE__ */ styled(Box<typeof Layer>, {
  base: { maxWidth: { base: "[calc(100vw - 24px)]" } },
});

export function Popover({
  className,
  hidden,
  maxHeight,
  offset,
  ...props
}: PopoverProps): JSX.Element {
  if (hidden) {
    return <HiddenDialog defaultOpen={props.defaultOpen} isOpen={props.isOpen} />;
  }

  return <Positioned {...props} as={Layer} positioning={{ className, maxHeight, offset }} />;
}
