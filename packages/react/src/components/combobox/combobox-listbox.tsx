"use client";

import type { JSX, Ref } from "react";
import { ListBox, type ListBoxProps } from "react-aria-components/ListBox";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Surface, hiddenStyle, type Styled } from "./surface.tsx";

export type ComboboxListboxProps<T = object> = Styled<ListBoxProps<T>> & {
  ref?: Ref<HTMLDivElement>;
};

const Root = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: {
    ...hiddenStyle,
    maxHeight: { base: "inherit" },
    outline: { base: "none" },
    overflowY: { base: "auto" },
    paddingY: { base: "space20" },
  },
});

export function ComboboxListbox<T extends object>({
  className,
  ...props
}: ComboboxListboxProps<T>): JSX.Element | null {
  const [styles, attributes] = splitCssProps(props);

  return (
    <Root
      {...styles}
      as={Surface}
      renderRoot={(classes) => (
        <ListBox<T>
          {...attributes}
          className={composeRenderProps(className, (name) => cx(classes, name))}
        />
      )}
    />
  );
}
