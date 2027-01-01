import { Box, Text, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function ASocialFeedItemHeader() {
  return (
    <MediaObject as="div" verticalAlign="center">
      <MediaFigure spacing="space40">
        <Box
          alignItems="center"
          aria-hidden="true"
          as="span"
          backgroundColor="colorBackgroundPrimary"
          borderRadius="borderRadiusCircle"
          color="colorTextInverse"
          display="flex"
          fontSize="fontSize20"
          justifyContent="center"
          size="sizeIcon70"
        >
          JB
        </Box>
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
