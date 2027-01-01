import { Anchor, Text, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function AboutMediaObject() {
  return (
    <MediaObject as="div" verticalAlign="center">
      <MediaFigure spacing="space40">
        <img alt="" height="42" src="/paste.svg" width="42" />
      </MediaFigure>
      <MediaBody as="div">
        <Text as="h3" fontSize="fontSize60" lineHeight="lineHeight60">
          <Anchor href="https://paste.twilio.design/">Paste</Anchor>
        </Text>
        <Text as="p" color="colorTextWeak" fontSize="fontSize20" lineHeight="lineHeight20">
          Design System
        </Text>
      </MediaBody>
    </MediaObject>
  );
}
