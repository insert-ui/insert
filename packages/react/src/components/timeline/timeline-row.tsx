import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { visibleAt } from "../../styling/visible-at.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon, type IconProps } from "../icon/index.ts";

export type RowProps = Omit<BoxProps<"li">, "as"> & {
  element?: string;
  icon?: IconProps["icon"];
  timestamp?: string;
};

const Row = /* @__PURE__ */ styled(Box<"li">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    columnGap: { base: "space50" },
    display: { base: "flex" },
    flexShrink: { base: 0 },
    position: { base: "relative" },
    rowGap: { base: "space50" },
  },
});

const Marker = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    _after: {
      borderInlineStartColor: "colorBorderWeaker",
      borderInlineStartStyle: "solid",
      borderInlineStartWidth: "borderWidth10",
      flexGrow: 1,
      minHeight: "sizeBase80",
    },
    "&:is([data-timeline-group] > li > *)": { display: "none" },
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    lg: {
      '&:where(li:has(~ li:not([hidden])[data-timeline-visible~="lg"]) > *)::after': {
        content: "''",
      },
    },
    mdOnly: {
      '&:where(li:has(~ li:not([hidden])[data-timeline-visible~="md"]) > *)::after': {
        content: "''",
      },
    },
    smDown: {
      '&:where(li:has(~ li:not([hidden])[data-timeline-visible~="base"]) > *)::after': {
        content: "''",
      },
    },
    smOnly: {
      '&:where(li:has(~ li:not([hidden])[data-timeline-visible~="sm"]) > *)::after': {
        content: "''",
      },
    },
    width: "sizeBase50",
  },
});

export function TimelineRow({
  children,
  element,
  icon,
  ...props
}: Omit<RowProps, "timestamp"> & { element: string }): JSX.Element {
  return (
    <Row {...props} as="li" data-paste-element={element} data-timeline-visible={visibleAt(props)}>
      <Marker aria-hidden data-paste-element={element + "_SEPARATOR"}>
        <Box data-paste-element={element + "_ICON_WRAPPER"}>
          {icon ? (
            <Box display="flex" marginY="space20">
              <Icon
                data-paste-element={element + "_ICON"}
                decorative
                icon={icon}
                size="sizeIcon10"
              />
            </Box>
          ) : (
            <Box
              backgroundColor="colorBackgroundStronger"
              borderRadius="borderRadiusCircle"
              data-paste-element={element + "_ICON_DOT"}
              marginY="space30"
              size="sizeBase20"
            />
          )}
        </Box>
      </Marker>
      {children}
    </Row>
  );
}
