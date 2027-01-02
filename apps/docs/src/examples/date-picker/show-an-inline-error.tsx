import { Anchor, Box, DatePicker, HelpText, Label } from "@insert-ui/react";
import { useId } from "react";

export default function ShowAnInlineError() {
  const id = useId();
  const help = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>When did the Jallianwala Bagh massacre take place?</Label>
      <DatePicker aria-describedby={help} hasError id={id} />
      <HelpText id={help} variant="error">
        Check the year. The massacre took place in 1919. Enter a date above.{" "}
        <Anchor
          href="https://www.hindustantimes.com/india-news/jallianwala-bagh-massacre-here-is-how-the-deadly-incident-transpired-102-years-ago-101618276752335.html"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about the Jallianwala Bagh massacre
        </Anchor>
      </HelpText>
    </Box>
  );
}
