import type { JSX, ReactElement } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Text } from "../text/index.ts";

export type MeterLabelProps = Omit<
  BoxProps,
  "as" | "children" | "id" | "dangerouslySetInnerHTML"
> & {
  children: string;
  element?: string;
  htmlFor: string;
  valueLabel?: string | ReactElement;
};

const Row = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "flex-end" },
    color: { base: "colorText" },
    columnGap: { base: "space20" },
    display: { base: "flex" },
    fontSize: { base: "fontSize30" },
    fontWeight: { base: "fontWeightMedium" },
    justifyContent: { base: "space-between" },
    lineHeight: { base: "lineHeight30" },
    marginBottom: { base: "space20" },
    overflowWrap: { base: "anywhere" },
    textTransform: { base: "none" },
  },
});

export function MeterLabel({
  children,
  element = "METER_LABEL",
  htmlFor,
  valueLabel,
  ...props
}: MeterLabelProps): JSX.Element {
  return (
    <Row data-paste-element={element + "_WRAPPER"} {...props}>
      <Box as="span" data-paste-element={element} id={`${htmlFor}METER_LABEL`}>
        {children}
      </Box>
      {valueLabel && (
        <Text
          aria-hidden="true"
          as="span"
          data-paste-element={element + "_VALUE_LABEL"}
          fontWeight="fontWeightSemibold"
          textAlign="end"
        >
          {valueLabel}
        </Text>
      )}
    </Row>
  );
}
