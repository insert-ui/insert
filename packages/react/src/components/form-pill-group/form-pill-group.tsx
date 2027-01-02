"use client";

import { createContext, type JSX, type Ref, useId, useMemo } from "react";
import { ListBox, type ListBoxProps } from "react-aria-components/ListBox";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cva, cx } from "../../../styled-system/css/index.js";
import { Box } from "../box/index.ts";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

type Size = "default" | "large";

export const PillGroupContext = createContext<{ hasAction: boolean; size: Size }>({
  hasAction: false,
  size: "default",
});

export type FormPillGroupProps<T extends object = object> = ListBoxProps<T> &
  Omit<StyleProps, keyof ListBoxProps<T> | "size"> & {
    element?: string;
    hidden?: boolean;
    i18nKeyboardControls: string;
    ref?: Ref<HTMLDivElement>;
    size?: Size;
  } & ({ "aria-label": string } | { "aria-labelledby": string });

const groupStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: "flex",
    flexWrap: "wrap",
    lineHeight: "lineHeight30",
    margin: "space0",
    maxWidth: "[100%]",
    padding: "space0",
  },
  variants: { large: { false: { gap: "space20" }, true: { gap: "space30" } } },
});

export function AriaRoot({
  className,
  renderRoot,
}: {
  className?: string;
  renderRoot: (name?: string) => JSX.Element;
}): JSX.Element {
  return renderRoot(className);
}

const StyledGroup = /* @__PURE__ */ styled(Box<typeof AriaRoot>, groupStyles);

export function FormPillGroup<T extends object>({
  "aria-describedby": description,
  className,
  element = "FORM_PILL_GROUP",
  i18nKeyboardControls,
  size = "default",
  ...props
}: FormPillGroupProps<T>): JSX.Element {
  const controls = useId();
  const hasAction = !!props.onAction;
  const context = useMemo(() => ({ hasAction, size }), [size, hasAction]);
  const [styles, attributes] = splitCssProps(props);

  return (
    <PillGroupContext.Provider value={context}>
      <ScreenReaderOnly hidden={props.hidden} id={controls}>
        {i18nKeyboardControls}
      </ScreenReaderOnly>
      <StyledGroup
        {...styles}
        as={AriaRoot}
        large={size === "large"}
        renderRoot={(classes) => (
          <ListBox<T>
            orientation="horizontal"
            shouldFocusWrap
            {...attributes}
            aria-describedby={[description, controls].filter(Boolean).join(" ")}
            className={composeRenderProps(className, (name) => cx(classes, name))}
            data-paste-element={element}
          />
        )}
      />
    </PillGroupContext.Provider>
  );
}
