import { Avatar, Text, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function ASocialFeedItemHeader() {
  return (
    <MediaObject as="div" verticalAlign="center">
      <MediaFigure as="div" spacing="space40">
        <Avatar aria-hidden="true" name="James Baldwin" size="sizeIcon70" />
      </MediaFigure>
      <MediaBody as="div">
        <Text color="colorTextWeak" fontSize="fontSize20" lineHeight="lineHeight10">
          3h
        </Text>
        <Text fontSize="fontSize30" fontWeight="fontWeightSemibold" lineHeight="lineHeight10">
          James Baldwin
        </Text>
      </MediaBody>
    </MediaObject>
  );
}
