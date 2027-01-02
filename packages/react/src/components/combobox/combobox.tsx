"use client";

import { createContext, type JSX, type Ref } from "react";
import {
  ComboBox,
  type ComboBoxProps,
  type ComboBoxRenderProps,
} from "react-aria-components/ComboBox";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Surface, hiddenStyle, type Styled } from "./surface.tsx";

type Mode = "single" | "multiple";

export type ComboboxProps<T = object, M extends Mode = "single"> = Styled<ComboBoxProps<T, M>> & {
  ref?: Ref<HTMLDivElement>;
};

export const FieldContext = createContext<ComboBoxRenderProps | null>(null);

const Root = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: { ...hiddenStyle, minWidth: { base: "size0" } },
});

export function Combobox<T, M extends Mode = "single">({
  children,
  className,
  ...props
}: ComboboxProps<T, M>): JSX.Element {
  const [styles, attributes] = splitCssProps(props);

  return (
    <Root
      {...styles}
      as={Surface}
      renderRoot={(classes) => (
        <ComboBox<T, M>
          {...attributes}
          className={composeRenderProps(className, (name) => cx(classes, name))}
        >
          {composeRenderProps(children, (content, state) => (
            <FieldContext value={state}>{content}</FieldContext>
          ))}
        </ComboBox>
      )}
    />
  );
}
