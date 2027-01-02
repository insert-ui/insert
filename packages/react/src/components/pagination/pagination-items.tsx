import { Children, isValidElement, type JSX, type ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type PaginationItemsProps = Omit<BoxProps<"ul">, "as"> & {
  children: ReactNode;
  element?: string;
};

const List = /* @__PURE__ */ styled(
  Box<"ul">,
  cva({
    base: {
      '&[hidden]:not([hidden="until-found" i])': { display: "none" },
      '& > li:has(> [hidden]:not([hidden="until-found" i]))': { display: "none" },
      display: { base: "inline-flex" },
      flexWrap: { base: "wrap" },
      margin: { base: "space0" },
      maxWidth: { base: "[100%]" },
      rowGap: { base: "space30" },
    },
    variants: {
      layout: {
        items: { columnGap: { base: "space90" }, padding: { base: "space0" } },
        numbers: {
          columnGap: { base: "space30" },
          justifyContent: { base: "center" },
          paddingBottom: { base: "space20" },
          paddingInline: { base: "space40" },
          paddingTop: { base: "space0" },
          width: { base: "[100%]" },
        },
      },
    },
  }),
);

export function PaginationItems(props: PaginationItemsProps): JSX.Element {
  return <PaginationList {...props} layout="items" />;
}

export function PaginationList({
  children,
  element = "PAGINATION_ITEMS",
  layout,
  ...props
}: PaginationItemsProps & { layout: "items" | "numbers" }): JSX.Element {
  return (
    <List {...props} as="ul" data-paste-element={element} layout={layout}>
      {Children.map(children, (child) =>
        isValidElement<Pick<BoxProps, "display">>(child) ? (
          <Box
            as="li"
            data-paste-element={element + "_ITEM"}
            display={child.props.display}
            flexDirection="column"
            listStyleType="none"
            margin="space0"
            minWidth="size0"
            padding="space0"
          >
            {child}
          </Box>
        ) : null,
      )}
    </List>
  );
}
