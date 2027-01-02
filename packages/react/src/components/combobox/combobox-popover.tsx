"use client";

import type { JSX, Ref } from "react";
import { Popover, type PopoverProps } from "react-aria-components/Popover";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Surface, hiddenStyle, type Styled } from "./surface.tsx";

export type ComboboxPopoverProps = Styled<PopoverProps> & { ref?: Ref<HTMLElement> };

const Popup = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: {
    ...hiddenStyle,
    backgroundColor: { base: "colorBackgroundBody" },
    borderRadius: { base: "borderRadius30" },
    boxShadow: { base: "shadowElevation10" },
    maxWidth: { base: "[calc(100vw - 24px)]" },
    overflow: { base: "auto" },
    width: { base: "[var(--trigger-width)]" },
  },
});

export function ComboboxPopover({
  className,
  maxHeight,
  offset,
  ...props
}: ComboboxPopoverProps): JSX.Element {
  const [styles, attributes] = splitCssProps(props);

  return (
    <Popup
      {...styles}
      as={Surface}
      renderRoot={(classes) => (
        <Popover
          {...attributes}
          className={composeRenderProps(className, (name) => cx(classes, name))}
          maxHeight={maxHeight}
          offset={offset}
        />
      )}
    />
  );
}
