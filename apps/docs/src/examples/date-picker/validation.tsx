import { Anchor, Box, DatePicker, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function Validation() {
  const id = useId();
  const help = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>When was Grace Hopper awarded the Presidential Medal of Freedom?</Label>
      <DatePicker aria-describedby={help} id={id} max="2016-11-25" min="2016-11-15" />
      <Text as="p" color="colorTextWeak" id={help} marginTop="space20">
        Hint: it was awarded posthumously by President Obama.{" "}
        <Anchor
          href="https://news.yale.edu/2017/02/10/grace-murray-hopper-1906-1992-legacy-innovation-and-service"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about Grace Hopper
        </Anchor>
      </Text>
    </Box>
  );
}
