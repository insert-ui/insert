import type { JSX, ReactElement } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Label } from "../label/index.ts";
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
    alignItems: "flex-end",
    columnGap: "space20",
    display: "flex",
    justifyContent: "space-between",
    overflowWrap: "anywhere",
  },
});

export function MeterLabel({
  children,
  element = "METER_LABEL",
  hidden,
  htmlFor,
  valueLabel,
  ...props
}: MeterLabelProps): JSX.Element {
  return (
    <Row data-paste-element={element + "_WRAPPER"} hidden={hidden}>
      <Label data-paste-element={element} {...props} as="div" id={`${htmlFor}METER_LABEL`}>
        {children}
      </Label>
      {valueLabel && (
        <Text
          aria-hidden="true"
          as="span"
          data-paste-element={element + "_VALUE_LABEL"}
          fontWeight="fontWeightSemibold"
          marginBottom="space20"
          textAlign="end"
        >
          {valueLabel}
        </Text>
      )}
    </Row>
  );
}
