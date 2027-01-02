import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type FileUploaderItemsListProps = Omit<BoxProps<"ul">, "as"> & { element?: string };

const List = /* @__PURE__ */ styled(Box<"ul">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "flex" },
    flexDirection: "column",
    margin: "space0",
    marginTop: "space40",
    padding: "space0",
    rowGap: "space30",
  },
});

export function FileUploaderItemsList({
  element = "FILE_UPLOADER_ITEMS_LIST",
  ...props
}: FileUploaderItemsListProps) {
  return <List as="ul" data-paste-element={element} {...props} />;
}
