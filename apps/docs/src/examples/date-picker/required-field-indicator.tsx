import { Anchor, Box, DatePicker, Label, RequiredDot, Text } from "@insert-ui/react";
import { useId } from "react";

export default function RequiredFieldIndicator() {
  const id = useId();
  const help = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        When was the abolition of slavery announced in Galveston Bay, Texas (also known as
        Juneteenth)?
      </Label>
      <DatePicker aria-describedby={help} id={id} required />
      <Text as="p" color="colorTextWeak" id={help} marginTop="space20">
        Enter a date above.{" "}
        <Anchor
          href="https://nmaahc.si.edu/blog-post/historical-legacy-juneteenth"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about Juneteenth
        </Anchor>
      </Text>
    </Box>
  );
}
