"use client";

import type { JSX, Ref } from "react";
import { ListBoxSection, type ListBoxSectionProps } from "react-aria-components/ListBox";

import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Surface, hiddenStyle, type Styled } from "./surface.tsx";

export type ComboboxListboxGroupProps<T = object> = Styled<ListBoxSectionProps<T>> & {
  ref?: Ref<HTMLElement>;
};

const Root = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: { ...hiddenStyle, paddingY: { base: "space20" } },
});

export function ComboboxListboxGroup<T extends object>({
  className,
  ...props
}: ComboboxListboxGroupProps<T>): JSX.Element | null {
  if (props.hidden) {
    return null;
  }

  const [styles, attributes] = splitCssProps(props);

  return (
    <Root
      {...styles}
      as={Surface}
      renderRoot={(classes) => (
        <ListBoxSection<T> {...attributes} className={cx(classes, className)} />
      )}
    />
  );
}
