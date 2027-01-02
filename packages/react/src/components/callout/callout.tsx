import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconAlertTriangleFilled from "@tabler/icons-react/icons/IconAlertTriangleFilled";
import IconCircleCheckFilled from "@tabler/icons-react/icons/IconCircleCheckFilled";
import IconInfoCircleFilled from "@tabler/icons-react/icons/IconInfoCircleFilled";
import IconSparklesFilled from "@tabler/icons-react/icons/IconSparklesFilled";
import IconX from "@tabler/icons-react/icons/IconX";
import { cva, type RecipeVariant } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "start" },
    backgroundColor: { base: "colorBackgroundBodyElevation" },
    borderLeftStyle: { base: "solid" },
    borderLeftWidth: { base: "borderWidth20" },
    columnGap: { base: "space50" },
    display: { base: "flex" },
    padding: { base: "space70" },
  },
  variants: {
    variant: {
      error: {
        backgroundColor: { base: "colorBackgroundErrorWeakest" },
        borderColor: { base: "colorBorderErrorWeak" },
        color: { base: "colorTextError" },
      },
      neutral: {
        borderColor: { base: "colorBorderNeutralWeak" },
        color: { base: "colorTextNeutral" },
      },
      new: { borderColor: { base: "colorBorderNewWeak" }, color: { base: "colorTextNew" } },
      success: {
        borderColor: { base: "colorBorderSuccessWeak" },
        color: { base: "colorTextSuccess" },
      },
      warning: {
        borderColor: { base: "colorBorderWarningWeak" },
        color: { base: "colorTextWarningStrong" },
      },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

const icons = {
  error: <Icon color="colorTextIconError" decorative icon={IconAlertOctagonFilled} />,
  neutral: <Icon color="colorTextIconNeutral" decorative icon={IconInfoCircleFilled} />,
  new: <Icon color="colorTextIconNew" decorative icon={IconSparklesFilled} />,
  success: <Icon color="colorTextIconSuccess" decorative icon={IconCircleCheckFilled} />,
  warning: <Icon color="colorTextIconWarning" decorative icon={IconAlertTriangleFilled} />,
};

export type CalloutProps = Omit<BoxProps, "as"> & {
  element?: string;
  i18nLabel: string;
  variant: RecipeVariant<typeof styles>["variant"];
} & (
    | { i18nDismissLabel: string; onDismiss: () => void }
    | { i18nDismissLabel?: never; onDismiss?: never }
  );

export function Callout({
  children,
  element = "CALLOUT",
  i18nDismissLabel,
  i18nLabel,
  onDismiss,
  variant,
  ...props
}: CalloutProps) {
  return (
    <Root {...props} data-paste-element={element} variant={variant}>
      <Box data-paste-element={element + "_ICON"}>
        {icons[variant]}
        <ScreenReaderOnly>{i18nLabel}</ScreenReaderOnly>
      </Box>
      <Box display="flex" flex="1" flexDirection="column" minWidth="size0" rowGap="space30">
        {children}
      </Box>
      {onDismiss && (
        <Button
          aria-label={i18nDismissLabel}
          data-paste-element={element + "_DISMISS_BUTTON"}
          onPress={onDismiss}
          size="reset"
          type="button"
          variant="secondary_icon"
        >
          <Icon
            data-paste-element={element + "_DISMISS_ICON"}
            decorative
            icon={IconX}
            size="sizeIcon20"
          />
        </Button>
      )}
    </Root>
  );
}
