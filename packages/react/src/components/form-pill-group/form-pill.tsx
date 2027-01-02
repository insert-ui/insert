"use client";

import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconX from "@tabler/icons-react/icons/IconX";
import {
  Children,
  type JSX,
  type DOMAttributes,
  type FocusEvent,
  useRef,
  useImperativeHandle,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
  useContext,
  useId,
} from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { Truncate } from "../truncate/index.ts";
import { FormPillContext } from "./form-pill-group.tsx";
import { pillStyles } from "./form-pill.styles.ts";
import { type FormPillStateReturn, splitState } from "./use-form-pill-state.ts";

type Item = HTMLButtonElement | HTMLDivElement;

export type FormPillProps = Omit<
  BoxProps,
  "as" | keyof DOMAttributes<Item> | "role" | "tabIndex" | "ref"
> &
  Omit<DOMAttributes<Item>, "onSelect"> &
  FormPillStateReturn & {
    children: ReactNode;
    disabled?: boolean;
    element?: string;
    onDismiss?: (event: MouseEvent<Item> | KeyboardEvent<Item>) => void;
    onSelect?: (event: MouseEvent<Item>) => void;
    ref?: Ref<Item>;
    selected?: boolean;
  } & (
    | { i18nErrorLabel: string; variant: "error" }
    | { i18nErrorLabel?: string; variant?: "default" }
  );

const Option = /* @__PURE__ */ styled(Box<"button">, pillStyles);

const TreeItem = /* @__PURE__ */ styled(Box<"div">, pillStyles);

function isLabel(child: ReactNode): child is string {
  return typeof child === "string";
}

export function FormPill(input: FormPillProps): JSX.Element {
  const {
    props: {
      children,
      disabled = false,
      element = "FORM_PILL",
      i18nErrorLabel,
      onClick,
      onDismiss,
      onFocus,
      onKeyDown,
      onSelect,
      ref,
      selected = false,
      variant = "default",
      ...props
    },
    state,
  } = splitState(input);

  const { size, variant: groupVariant } = useContext(FormPillContext);
  const generated = useId();
  const id = props.id ?? state.baseId + generated;
  const tree = groupVariant === "tree";

  const optionRef = useRef<HTMLButtonElement>(null);
  const treeRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => (tree ? treeRef.current! : optionRef.current!), [tree]);
  const error = variant === "error";
  const large = size === "large";
  const dismissible = !!onDismiss && !disabled;
  const iconSize = large ? "sizeIcon20" : "sizeIcon10";

  if (disabled && selected) {
    throw new Error("A FormPill cannot be selected and disabled at the same time.");
  }

  function dismiss(event: MouseEvent<Item> | KeyboardEvent<Item>) {
    const pill = event.currentTarget;
    pill.focus();
    onDismiss?.(event);

    if (state.next() === pill) {
      pill.parentElement?.focus();
    }
  }

  function handleKeyDown(event: KeyboardEvent<Item>) {
    onKeyDown?.(event);

    if (event.defaultPrevented || event.nativeEvent.isComposing) {
      return;
    }

    const { currentTarget, key } = event;

    if (key === "ArrowLeft" || key === "ArrowRight") {
      event.preventDefault();
      const rtl = state.rtl ?? getComputedStyle(currentTarget).direction === "rtl";

      if ((key === "ArrowLeft") === rtl) {
        state.next();
      } else {
        state.previous();
      }
    } else if (key === "Home" || key === "End") {
      event.preventDefault();

      if (key === "Home") {
        state.first();
      } else {
        state.last();
      }
    } else if (dismissible && (key === "Backspace" || key === "Delete")) {
      event.preventDefault();
      dismiss(event);
    } else if (tree && (key === "Enter" || key === " ")) {
      event.preventDefault();

      if (!disabled) {
        currentTarget.click();
      }
    }
  }

  function handleClick(event: MouseEvent<Item>) {
    if (disabled) {
      return;
    }

    const close = event.currentTarget.querySelector("[data-close]");

    if (dismissible && close && event.nativeEvent.composedPath().includes(close)) {
      dismiss(event);

      return;
    }

    onClick?.(event);

    if (!event.defaultPrevented) {
      onSelect?.(event);
    }
  }

  const item = {
    ...props,
    "aria-disabled": disabled,
    "aria-selected": selected,
    children: (
      <>
        {error && (
          <>
            <Icon decorative icon={IconAlertOctagonFilled} size={iconSize} />
            <ScreenReaderOnly>{i18nErrorLabel!}</ScreenReaderOnly>
          </>
        )}
        {Children.map(children, (child) =>
          isLabel(child) ? <Truncate title={child}>{child}</Truncate> : child,
        )}
        {dismissible && (
          <Box
            _hover={{
              boxShadow: error ? "shadowBorderErrorStronger" : "shadowBorderPrimaryStronger",
            }}
            alignItems="center"
            aria-hidden="true"
            as="span"
            borderRadius="borderRadiusCircle"
            cursor="pointer"
            data-close=""
            data-paste-element={element + "_CLOSE"}
            display="flex"
            height={large ? "sizeIcon50" : "sizeIcon40"}
            insetBlockStart="0"
            insetInlineEnd="0"
            justifyContent="center"
            position="absolute"
            width={large ? "sizeIcon50" : "sizeIcon40"}
          >
            <Icon decorative icon={IconX} size={iconSize} />
          </Box>
        )}
      </>
    ),
    "data-form-pill": "",
    "data-paste-element": element,
    dismissible,
    id,
    interactive: !disabled && Boolean(onSelect || onClick),
    onClick: handleClick,
    onFocus(event: FocusEvent<Item>) {
      state.setCurrentId(id);
      onFocus?.(event);
    },
    onKeyDown: handleKeyDown,
    pillSize: size,
    tabIndex: state.currentId === id ? 0 : -1,
    tone: disabled
      ? "disabled"
      : selected
        ? error
          ? "selectedError"
          : "selected"
        : error
          ? "error"
          : "normal",
  } as const;

  return tree ? (
    <TreeItem {...item} as="div" ref={treeRef} role="treeitem" />
  ) : (
    <Option {...item} as="button" ref={optionRef} role="option" type="button" />
  );
}
