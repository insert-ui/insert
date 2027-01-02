import { Text, type TextProps } from "../text/index.ts";

export type FileUploaderItemTitleProps = Omit<TextProps, "as" | "children"> & {
  children: string;
  element?: string;
};

export function FileUploaderItemTitle({
  element = "FILE_UPLOADER_ITEM_TITLE",
  ...props
}: FileUploaderItemTitleProps) {
  return <Text data-paste-element={element} overflowWrap="anywhere" {...props} />;
}
