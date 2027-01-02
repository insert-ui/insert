"use client";

import type { JSX, Ref } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
  UNSTABLE_ToastRegion as AriaToastRegion,
  type ToastRegionProps as AriaToastRegionProps,
} from "react-aria-components/Toast";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";

export type ToastRegionProps<T> = Omit<AriaToastRegionProps<T>, "aria-label"> &
  Omit<StyleProps, keyof AriaToastRegionProps<T>> & {
    i18nLabel: string;
    ref?: Ref<HTMLDivElement>;
  };

export function ToastRoot({
  className,
  renderRoot,
}: {
  className?: string;
  renderRoot: (classes?: string) => JSX.Element;
}): JSX.Element {
  return renderRoot(className);
}

const Region = /* @__PURE__ */ styled(Box<typeof ToastRoot>, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: "grid",
    gap: "space40",
    gridTemplateColumns: "minmax(0, 1fr)",
    left: { base: "token(spacings.space40)", sm: "auto" },
    maxWidth: "[calc(100vw - 2 * token(spacings.space40))]",
    position: "fixed",
    right: "token(spacings.space40)",
    top: "token(spacings.space90)",
    zIndex: "zIndex90",
  },
});

export function ToastRegion<T>({
  children,
  className,
  i18nLabel,
  ...props
}: ToastRegionProps<T>): JSX.Element {
  const [styles, attributes] = splitCssProps(props);

  return (
    <Region
      as={ToastRoot}
      {...styles}
      renderRoot={(classes) => (
        <AriaToastRegion<T>
          {...attributes}
          aria-label={i18nLabel}
          className={composeRenderProps(className, (name) => cx(classes, name))}
        >
          {children}
        </AriaToastRegion>
      )}
    />
  );
}
