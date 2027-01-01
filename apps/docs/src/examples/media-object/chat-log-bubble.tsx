import { Avatar, Box, Text, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function ChatLogBubble() {
  return (
    <Box display="flex" justifyContent="flex-end">
      <MediaObject as="div" minWidth="size0">
        <MediaBody as="div" maxWidth="size30">
          <Box
            backgroundColor="colorBackgroundPrimary"
            borderRadius="borderRadius20"
            borderStartEndRadius="borderRadius0"
            color="colorTextInverse"
            fontSize="fontSize30"
            lineHeight="lineHeight20"
            padding="space30"
          >
            Racism should never have happened and so you don&apos;t get a cookie for reducing it.
          </Box>
          <Text color="colorTextWeak" fontSize="fontSize20" textAlign="end">
            Chimamanda Ngozi Adichie
          </Text>
        </MediaBody>
        <MediaFigure align="end" as="div" spacing="space40">
          <Avatar aria-hidden="true" name="Chimamanda Ngozi Adichie" size="sizeIcon50" />
        </MediaFigure>
      </MediaObject>
    </Box>
  );
}
