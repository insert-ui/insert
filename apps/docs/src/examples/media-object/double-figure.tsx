import { Box, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function DoubleFigure() {
  return (
    <MediaObject as="div" verticalAlign="center">
      <MediaFigure as="div" spacing="space40">
        <Box
          backgroundColor="colorBackgroundStrong"
          borderRadius="borderRadius20"
          size="sizeIcon100"
        />
      </MediaFigure>
      <MediaBody as="div">Some Text</MediaBody>
      <MediaFigure align="end" as="div" spacing="space40">
        <Box
          backgroundColor="colorBackgroundStrong"
          borderRadius="borderRadius20"
          size="sizeIcon100"
        />
      </MediaFigure>
    </MediaObject>
  );
}
