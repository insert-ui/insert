import { Box } from "@insert-ui/react";
import { createLink } from "@tanstack/react-router";
import type { ComponentPropsWithRef } from "react";

export type AnchorProps = Omit<ComponentPropsWithRef<"a">, "color">;

export function TextAnchor(props: AnchorProps) {
  return (
    <Box
      _focusVisible={{ boxShadow: "shadowFocus" }}
      _hover={{ color: "colorTextLinkStrong" }}
      as="a"
      borderRadius="borderRadius10"
      color="colorTextLink"
      outline="2px solid transparent"
      overflowWrap="anywhere"
      textDecoration="underline"
      textUnderlineOffset="0.2em"
      {...props}
    />
  );
}

export const TextLink = createLink(TextAnchor);

export function PlainAnchor(props: AnchorProps) {
  return (
    <Box
      _focusVisible={{ boxShadow: "shadowFocus" }}
      _hover={{ color: "colorTextLink" }}
      alignItems="center"
      as="a"
      borderRadius="borderRadius20"
      color="colorText"
      display="flex"
      gap="space30"
      outline="2px solid transparent"
      textDecoration="none"
      {...props}
    />
  );
}

export const PlainLink = createLink(PlainAnchor);
