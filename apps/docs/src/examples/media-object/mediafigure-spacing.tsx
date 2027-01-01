import { Box, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function MediafigureSpacing() {
  return (
    <MediaObject as="div">
      <MediaFigure as="div" spacing="space40">
        <Box
          backgroundColor="colorBackgroundStrong"
          borderRadius="borderRadius20"
          size="sizeIcon100"
        />
      </MediaFigure>
      <MediaBody as="div">Some Text</MediaBody>
    </MediaObject>
  );
}
