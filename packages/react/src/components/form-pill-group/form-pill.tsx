"use client";

import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconX from "@tabler/icons-react/icons/IconX";
import { Children, type JSX, type Ref, useContext, type SyntheticEvent } from "react";
import { ListBoxItem, type ListBoxItemProps } from "react-aria-components/ListBox";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { Truncate } from "../truncate/index.ts";
import { AriaRoot, PillGroupContext } from "./form-pill-group.tsx";
import { pillStyles, pillVariants } from "./form-pill.styles.ts";

const StyledPill = /* @__PURE__ */ styled(Box<typeof AriaRoot>, pillStyles);

export type FormPillProps<T = object> = ListBoxItemProps<T> &
  Omit<StyleProps, keyof ListBoxItemProps<T>> & {
    element?: string;
    hidden?: boolean;
    onDismiss?: () => void;
  } & (
    | { href: string; ref?: Ref<HTMLAnchorElement> }
    | { href?: undefined; ref?: Ref<HTMLDivElement> }
  ) &
  (
    | { i18nErrorLabel: string; variant: "error" | "default" }
    | { i18nErrorLabel?: string; variant?: "default" }
  );

function isLabel(child: ListBoxItemProps["children"]): child is string {
  return typeof child === "string";
}

function stop(event: SyntheticEvent) {
  event.stopPropagation();
}

export function FormPill<T>({
  children,
  className,
  element = "FORM_PILL",
  i18nErrorLabel,
  onDismiss,
  onKeyDown,
  ref,
  render,
  textValue,
  variant = "default",
  ...props
}: FormPillProps<T>): JSX.Element | null {
  const { hasAction, size } = useContext(PillGroupContext);

  if (props.hidden) {
    return null;
  }

  const large = size === "large";
  const error = variant === "error";
  const iconSize = large ? "sizeIcon20" : "sizeIcon10";
  const [styles, attributes] = splitCssProps(props);

  return (
    <ListBoxItem<T>
      {...attributes}
      className={className}
      data-paste-element={element}
      onKeyDown={(event) => {
        if (onKeyDown) {
          onKeyDown(event);
        } else {
          event.continuePropagation();
        }

        if (
          onDismiss &&
          !event.defaultPrevented &&
          !event.nativeEvent.isComposing &&
          event.currentTarget.getAttribute("aria-disabled") !== "true" &&
          (event.key === "Delete" || event.key === "Backspace")
        ) {
          event.preventDefault();
          onDismiss();
        }
      }}
      // SAFETY: React Aria declares a div ref but renders an anchor for href. FormPillProps pairs each ref with its element.
      ref={ref as Ref<HTMLDivElement>}
      render={(dom, state) => (
        <StyledPill
          {...styles}
          {...pillVariants(
            size,
            state,
            error,
            !!onDismiss,
            hasAction || !!props.onAction || !!props.href,
          )}
          as={AriaRoot}
          renderRoot={(classes) => {
            const root = { ...dom, className: cx(classes, dom.className) };

            if (render) {
              return render(root, state);
            }

            return "href" in root ? <a {...root} /> : <div {...root} />;
          }}
        />
      )}
      textValue={textValue ?? (isLabel(children) ? children : undefined)}
    >
      {composeRenderProps(children, (content, state) => (
        <>
          {error && (
            <>
              <Icon decorative icon={IconAlertOctagonFilled} size={iconSize} />
              <ScreenReaderOnly>{i18nErrorLabel!}</ScreenReaderOnly>
            </>
          )}
          {Children.map(content, (child) =>
            isLabel(child) ? <Truncate title={child}>{child}</Truncate> : child,
          )}
          {onDismiss && !state.isDisabled && (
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
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onDismiss();
              }}
              onMouseDown={stop}
              onPointerDown={stop}
              position="absolute"
              width={large ? "sizeIcon50" : "sizeIcon40"}
            >
              <Icon decorative icon={IconX} size={iconSize} />
            </Box>
          )}
        </>
      ))}
    </ListBoxItem>
  );
}
