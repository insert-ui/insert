"use client";

import type { JSX, Ref } from "react";
import { ListBoxItem, type ListBoxItemProps } from "react-aria-components/ListBox";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Surface, hiddenStyle, type Styled } from "./surface.tsx";

export type ComboboxListboxOptionProps<T = object> = Styled<ListBoxItemProps<T>> & {
  ref?: Ref<HTMLDivElement>;
};

const Root = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: {
    ...hiddenStyle,
    _disabled: { color: "colorTextWeaker", cursor: "not-allowed" },
    "&[data-focused]": { outline: "2px solid currentColor", outlineOffset: "-2px" },
    "&[data-focused], &[data-hovered], &[data-pressed]": {
      backgroundColor: { base: "colorBackgroundBodyElevationPrimary" },
      color: { base: "colorTextPrimary" },
    },
    "&[data-selected]": {
      backgroundColor: "colorBackgroundBodyElevationPrimary",
      fontWeight: "fontWeightBold",
    },
    color: { base: "colorText" },
    cursor: { base: "pointer" },
    fontSize: { base: "fontSize30" },
    lineHeight: { base: "lineHeight30" },
    overflow: { base: "hidden" },
    paddingX: { base: "space40" },
    paddingY: { base: "space30" },
    textOverflow: { base: "ellipsis" },
    whiteSpace: { base: "nowrap" },
  },
});

export function ComboboxListboxOption<T extends object>({
  className,
  ...props
}: ComboboxListboxOptionProps<T>): JSX.Element | null {
  if (props.hidden) {
    return null;
  }

  const [styles, attributes] = splitCssProps(props);

  return (
    <Root
      {...styles}
      as={Surface}
      renderRoot={(classes) => (
        <ListBoxItem<T>
          {...attributes}
          className={composeRenderProps(className, (name) => cx(classes, name))}
        />
      )}
    />
  );
}
