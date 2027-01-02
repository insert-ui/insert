import { Anchor, Box, DatePicker, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function DisableAField() {
  const id = useId();
  const help = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label disabled htmlFor={id}>
        When did the Supreme Court ban anti-miscegenation laws (in Loving v. Virginia)?
      </Label>
      <DatePicker aria-describedby={help} defaultValue="1967-06-12" disabled id={id} />
      <Text as="p" color="colorTextWeak" id={help} marginTop="space20">
        <Anchor
          href="https://www.oyez.org/cases/1966/395"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about Loving Day
        </Anchor>
      </Text>
    </Box>
  );
}
