import type { JSX } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import type { asTags } from "../heading/index.ts";

type HeaderProps<T extends asTags> = Omit<BoxProps<T>, "children" | "as"> & {
  children: string;
  element?: string;
};

export type CodeBlockHeaderProps = {
  [Tag in asTags]: HeaderProps<Tag> & (Tag extends "h3" ? { as?: Tag } : { as: Tag });
}[asTags];

export function CodeBlockHeader(props: CodeBlockHeaderProps): JSX.Element;
export function CodeBlockHeader({
  as = "h3",
  element = "CODE_BLOCK_HEADER",
  ...props
}: {
  as?: asTags;
  element?: string;
}): JSX.Element {
  return (
    <Box
      as={as}
      backgroundColor="colorBackgroundInverseStrong"
      borderTopLeftRadius="borderRadius20"
      borderTopRightRadius="borderRadius20"
      color="colorTextInverse"
      data-element={element}
      flexBasis="100%"
      fontSize="fontSize30"
      fontWeight="fontWeightSemibold"
      margin="space0"
      padding="space70"
      paddingY="space50"
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
      {...props}
    />
  );
}
