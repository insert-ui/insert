import { Anchor, Box, DatePicker, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function KeepADateReadable() {
  const id = useId();
  const help = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>
        In what month was the Combahee River Collective (CRC) Statement published?
      </Label>
      <DatePicker aria-describedby={help} defaultValue="1977-04-01" id={id} readOnly />
      <Text as="p" color="colorTextWeak" id={help} marginTop="space20">
        <Anchor
          href="https://combaheerivercollective.weebly.com/"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about the CRC
        </Anchor>
      </Text>
    </Box>
  );
}
