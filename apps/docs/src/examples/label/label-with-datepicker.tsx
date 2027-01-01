import { Anchor, Box, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function LabelWithDatepicker() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Label htmlFor={id} required>
        When was the abolition of slavery announced in Galveston Bay, Texas (also known as
        Juneteenth)?
      </Label>
      <Box
        aria-describedby={id + "-help"}
        as="input"
        id={id}
        minWidth="size0"
        required
        type="date"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter a date above.{" "}
        <Anchor
          href="https://nmaahc.si.edu/blog-post/historical-legacy-juneteenth"
          i18nExternalLinkLabel="External link"
          showExternal
        >
          Read more about Juneteenth
        </Anchor>
      </Text>
    </Box>
  );
}
