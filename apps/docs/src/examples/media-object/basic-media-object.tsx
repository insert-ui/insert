import { Box, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function BasicMediaObject() {
  return (
    <MediaObject as="div">
      <MediaFigure as="div">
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
