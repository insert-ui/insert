import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconAlertTriangleFilled from "@tabler/icons-react/icons/IconAlertTriangleFilled";
import IconCircleCheckFilled from "@tabler/icons-react/icons/IconCircleCheckFilled";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";

const icons = {
  default: null,
  error: IconAlertOctagonFilled,
  error_inverse: IconAlertOctagonFilled,
  inverse: null,
  success: IconCircleCheckFilled,
  warning: IconAlertTriangleFilled,
};

export type HelpTextVariants = keyof typeof icons;

export type HelpTextProps = Omit<BoxProps<"div">, "as"> & {
  element?: string;
  variant?: HelpTextVariants;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    columnGap: { base: "space20" },
    display: { base: "flex" },
    fontSize: { base: "fontSize30" },
    lineHeight: { base: "lineHeight30" },
    marginTop: { base: "space30" },
  },
  variants: {
    variant: {
      default: { color: { base: "colorTextWeak" } },
      error: { color: { base: "colorTextError" } },
      error_inverse: { color: { base: "colorTextErrorWeak" } },
      inverse: { color: { base: "colorTextInverseWeaker" } },
      success: { color: { base: "colorTextSuccess" } },
      warning: { color: { base: "colorTextWarning" } },
    },
  },
});

const Message = /* @__PURE__ */ styled(Box<"div">, styles);

export function HelpText({
  children,
  element = "HELP_TEXT",
  variant = "default",
  ...props
}: HelpTextProps) {
  const icon = icons[variant];

  return (
    <Message {...props} data-paste-element={element} variant={variant}>
      {icon && (
        <Icon
          color={variant === "success" ? "colorTextIconSuccess" : undefined}
          decorative
          icon={icon}
          size="sizeIcon20"
        />
      )}
      <span>{children}</span>
    </Message>
  );
}
