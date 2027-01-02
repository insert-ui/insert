import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconAlertTriangleFilled from "@tabler/icons-react/icons/IconAlertTriangleFilled";
import IconInfoCircleFilled from "@tabler/icons-react/icons/IconInfoCircleFilled";
import IconX from "@tabler/icons-react/icons/IconX";
import type { ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { MediaBody, MediaFigure, MediaObject } from "../media-object/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

type IconLabels = {
  i18nErrorLabel: string;
  i18nNeutralLabel: string;
  i18nWarningLabel: string;
};

type Severity =
  | (IconLabels & { variant: "error" | "neutral" | "warning" })
  | { i18nErrorLabel: string; variant: "error" }
  | { i18nNeutralLabel: string; variant: "neutral" }
  | { i18nWarningLabel: string; variant: "warning" };

type Dismissal =
  | { i18nDismissLabel: string; onDismiss: () => void }
  | { i18nDismissLabel?: string; onDismiss?: undefined };

export type AlertProps = Omit<BoxProps, "as" | "children"> &
  Partial<IconLabels> &
  Severity &
  Dismissal & {
    children: NonNullable<ReactNode>;
    element?: string;
  };

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderRadius: { base: "borderRadius30" },
    borderStyle: { base: "solid" },
    borderWidth: { base: "borderWidth10" },
    padding: { base: "space50" },
  },
  variants: {
    variant: {
      error: {
        backgroundColor: { base: "colorBackgroundErrorWeakest" },
        borderColor: { base: "colorBorderErrorWeaker" },
        color: { base: "colorTextError" },
      },
      neutral: {
        backgroundColor: { base: "colorBackgroundNeutralWeakest" },
        borderColor: { base: "colorBorderNeutralWeaker" },
        color: { base: "colorTextNeutral" },
      },
      warning: {
        backgroundColor: { base: "colorBackgroundWarningWeakest" },
        borderColor: { base: "colorBorderWarningWeaker" },
        color: { base: "colorTextWarningStrong" },
      },
    },
  },
});

const Region = /* @__PURE__ */ styled(Box<"div">, styles);

export function Alert({
  children,
  element = "ALERT",
  i18nDismissLabel,
  i18nErrorLabel,
  i18nNeutralLabel,
  i18nWarningLabel,
  onDismiss,
  role,
  variant,
  ...props
}: AlertProps) {
  return (
    <Region
      {...props}
      data-paste-element={element}
      role={role ?? (variant === "neutral" ? "status" : "alert")}
      variant={variant}
    >
      <MediaObject as="div">
        <MediaFigure as="div" spacing="space30">
          {variant === "error" && (
            <Icon
              color="colorTextIconError"
              data-paste-element={element + "_ICON"}
              icon={IconAlertOctagonFilled}
              size="sizeIcon20"
              title={i18nErrorLabel}
            />
          )}
          {variant === "warning" && (
            <Icon
              color="colorTextIconWarning"
              data-paste-element={element + "_ICON"}
              icon={IconAlertTriangleFilled}
              size="sizeIcon20"
              title={i18nWarningLabel}
            />
          )}
          {variant === "neutral" && (
            <Icon
              color="colorTextIconNeutral"
              data-paste-element={element + "_ICON"}
              icon={IconInfoCircleFilled}
              size="sizeIcon20"
              title={i18nNeutralLabel}
            />
          )}
        </MediaFigure>
        <MediaBody as="div">{children}</MediaBody>
        {onDismiss && (
          <MediaFigure align="end" spacing="space60">
            <Button
              _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
              data-paste-element={element + "_DISMISS_BUTTON"}
              onPress={onDismiss}
              size="reset"
              variant="secondary_icon"
            >
              <Icon
                color="colorTextIcon"
                data-paste-element={element + "_DISMISS_ICON"}
                decorative
                icon={IconX}
                size="sizeIcon20"
              />
              <ScreenReaderOnly>{i18nDismissLabel}</ScreenReaderOnly>
            </Button>
          </MediaFigure>
        )}
      </MediaObject>
    </Region>
  );
}
