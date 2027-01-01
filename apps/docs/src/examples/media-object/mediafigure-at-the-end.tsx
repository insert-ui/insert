import { Box, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function MediafigureAtTheEnd() {
  return (
    <MediaObject as="div" verticalAlign="center">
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
