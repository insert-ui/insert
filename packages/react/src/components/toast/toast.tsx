"use client";

import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconAlertTriangleFilled from "@tabler/icons-react/icons/IconAlertTriangleFilled";
import IconCircleCheckFilled from "@tabler/icons-react/icons/IconCircleCheckFilled";
import IconInfoCircleFilled from "@tabler/icons-react/icons/IconInfoCircleFilled";
import IconX from "@tabler/icons-react/icons/IconX";
import type { JSX, Ref } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
  Text,
  UNSTABLE_Toast as AriaToast,
  UNSTABLE_ToastContent as AriaToastContent,
  type ToastProps as AriaToastProps,
} from "react-aria-components/Toast";
import { cva, cx, type RecipeVariant } from "../../../styled-system/css/index.js";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ToastRoot } from "./toast-region.tsx";

const styles = /* @__PURE__ */ cva({
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      "@starting-style": { opacity: 0, transform: "translateX(100%)" },
      transition: "transform 220ms ease-out, opacity 220ms ease-out",
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "start",
    borderRadius: "borderRadius30",
    borderStyle: "solid",
    borderWidth: "borderWidth10",
    boxShadow: "shadowElevation20",
    display: "flex",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    gap: "space40",
    lineHeight: "lineHeight30",
    maxWidth: "[100%]",
    overflowWrap: "anywhere",
    padding: "space60",
    width: { base: "[100%]", sm: "size40" },
  },
  variants: {
    variant: {
      error: {
        backgroundColor: "colorBackgroundErrorWeakest",
        borderColor: "colorBorderErrorWeak",
        color: "colorTextError",
      },
      neutral: {
        backgroundColor: "colorBackgroundNeutralWeakest",
        borderColor: "colorBorderNeutralWeak",
        color: "colorTextNeutral",
      },
      success: {
        backgroundColor: "colorBackgroundSuccessWeakest",
        borderColor: "colorBorderSuccessWeak",
        color: "colorTextSuccess",
      },
      warning: {
        backgroundColor: "colorBackgroundWarningWeakest",
        borderColor: "colorBorderWarningWeak",
        color: "colorTextWarningStrong",
      },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<typeof ToastRoot>, styles);

const icons = {
  error: { color: "colorTextIconError", icon: IconAlertOctagonFilled },
  neutral: { color: "colorTextIconNeutral", icon: IconInfoCircleFilled },
  success: { color: "colorTextIconSuccess", icon: IconCircleCheckFilled },
  warning: { color: "colorTextIconWarning", icon: IconAlertTriangleFilled },
} as const;

export type ToastVariants = RecipeVariant<typeof styles>["variant"];

export type ToastProps<T> = AriaToastProps<T> &
  Omit<StyleProps, keyof AriaToastProps<T>> & {
    element?: string;
    i18nLabel: string;
    ref?: Ref<HTMLDivElement>;
    variant: ToastVariants;
  } & (
    | { i18nDismissLabel: string; isDismissible?: true }
    | { i18nDismissLabel?: never; isDismissible: false }
  );

export function Toast<T>({
  children,
  className,
  element = "TOAST",
  i18nDismissLabel,
  i18nLabel,
  isDismissible = true,
  variant,
  ...props
}: ToastProps<T>): JSX.Element {
  const [styleProps, attributes] = splitCssProps(props);

  return (
    <Root
      {...styleProps}
      as={ToastRoot}
      renderRoot={(classes) => (
        <AriaToast<T>
          {...attributes}
          className={composeRenderProps(className, (name) => cx(classes, name))}
          data-paste-element={element}
        >
          {composeRenderProps(children, (content) => (
            <>
              <Box as={AriaToastContent} display="flex" flex="1" gap="space60" minWidth="size0">
                <Icon
                  {...icons[variant]}
                  data-paste-element={element + "_ICON"}
                  size="sizeIcon20"
                  title={i18nLabel}
                />
                <Text slot="title">{content}</Text>
              </Box>
              {isDismissible && (
                <Button
                  aria-label={i18nDismissLabel}
                  data-paste-element={element + "_CLOSE_BUTTON"}
                  size="reset"
                  slot="close"
                  variant="secondary_icon"
                >
                  <Icon
                    data-paste-element={element + "_CLOSE_ICON"}
                    decorative
                    icon={IconX}
                    size="sizeIcon20"
                  />
                </Button>
              )}
            </>
          ))}
        </AriaToast>
      )}
      variant={variant}
    />
  );
}
