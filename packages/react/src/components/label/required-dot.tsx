import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

export type RequiredDotProps = Omit<BoxProps<"span">, "as" | "children"> &
  ({ decorative: true; i18nLabel?: never } | { decorative?: false; i18nLabel: string });

const Marker = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    _before: {
      backgroundColor: "colorBackgroundRequired",
      borderRadius: "borderRadiusCircle",
      content: '""',
      size: "[4px]",
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    cursor: "pointer",
    display: { base: "flex" },
    height: "sizeIcon30",
    justifyContent: "center",
  },
});

export function RequiredDot({ decorative, i18nLabel, ...props }: RequiredDotProps): JSX.Element {
  return (
    <Marker
      as="span"
      {...props}
      aria-hidden={decorative || props["aria-hidden"]}
      title={decorative ? undefined : i18nLabel}
    >
      {!decorative && <ScreenReaderOnly>{i18nLabel}</ScreenReaderOnly>}
    </Marker>
  );
}
