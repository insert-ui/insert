import type { ComponentPropsWithRef, JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { InputBoxProps } from "../input-box/index.ts";

// Panda consumes size as a style prop. The browser needs it as a row count.
function NativeSelect({
  rowCount,
  ...props
}: ComponentPropsWithRef<"select"> & { rowCount?: number }): JSX.Element {
  return <select {...props} size={rowCount} />;
}

export type SelectElementProps = Omit<BoxProps<"select">, "as" | "size"> &
  Pick<InputBoxProps, "hasError" | "variant"> & {
    children: NonNullable<ReactNode>;
    element?: string;
    size?: number;
  };

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: { background: "none", cursor: "not-allowed", opacity: 1 },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    appearance: "none",
    border: "none",
    borderRadius: "borderRadius30",
    boxShadow: "none",
    cursor: "pointer",
    display: { base: "block" },
    fontFamily: "inherit",
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight20",
    margin: "space0",
    minWidth: "size0",
    paddingInlineEnd: "space100",
    paddingInlineStart: "space40",
    paddingY: "space30",
    width: "[100%]",
  },
  variants: {
    variant: {
      default: {
        _disabled: { color: "colorTextWeaker" },
        backgroundColor: "colorBackgroundBody",
        color: "colorText",
      },
      inverse: {
        _disabled: { color: "colorTextInverseWeakest" },
        backgroundColor: "colorBackgroundInverse",
        color: "colorTextInverse",
      },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<typeof NativeSelect>, styles);

export function SelectElement({
  element = "SELECT_ELEMENT",
  hasError,
  size,
  variant = "default",
  ...props
}: SelectElementProps): JSX.Element {
  return (
    <Root
      aria-invalid={hasError}
      as={NativeSelect}
      data-paste-element={element}
      rowCount={size}
      variant={variant}
      {...props}
    />
  );
}
