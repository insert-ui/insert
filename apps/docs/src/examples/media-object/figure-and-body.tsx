import { Box, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function FigureAndBody() {
  return (
    <Box aria-hidden="true" backgroundColor="colorBackgroundStrong" padding="space40">
      <MediaObject as="div">
        <MediaFigure as="div" spacing="space40">
          <Box backgroundColor="colorBackgroundPrimary" size="sizeIcon110" />
        </MediaFigure>
        <MediaBody as="div">
          <Box backgroundColor="colorBackgroundPrimary" height="sizeIcon110" />
        </MediaBody>
      </MediaObject>
    </Box>
  );
}
