import { Anchor, Box, DatePicker, Icon, Label, Text } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function ShowAnInlineError() {
  const id = useId();
  const help = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>When did the Jallianwala Bagh massacre take place?</Label>
      <DatePicker aria-describedby={help} hasError id={id} />
      <Text as="p" color="colorTextError" id={help} marginTop="space20">
        <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> Check the year. The massacre
        took place in 1919. Enter a date above.{" "}
        <Anchor
          href="https://www.hindustantimes.com/india-news/jallianwala-bagh-massacre-here-is-how-the-deadly-incident-transpired-102-years-ago-101618276752335.html"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about the Jallianwala Bagh massacre
        </Anchor>
      </Text>
    </Box>
  );
}
