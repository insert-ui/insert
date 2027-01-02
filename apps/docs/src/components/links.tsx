import { Anchor, type AnchorProps } from "@insert-ui/react";
import { createLink } from "@tanstack/react-router";

export function TextAnchor(props: AnchorProps) {
  return (
    <Anchor
      _active={{ color: "colorTextLinkStrong" }}
      _hover={{ color: "colorTextLinkStrong" }}
      overflowWrap="anywhere"
      target="_self"
      textUnderlineOffset="0.2em"
      {...props}
    />
  );
}

export const TextLink = createLink(TextAnchor);

export function PlainAnchor(props: AnchorProps) {
  return (
    <Anchor
      _active={{ color: "colorTextLinkStrong" }}
      _hover={{ color: "colorTextLink" }}
      alignItems="center"
      color="colorText"
      display="flex"
      gap="space30"
      target="_self"
      textDecoration="none"
      {...props}
    />
  );
}

export const PlainLink = createLink(PlainAnchor);
