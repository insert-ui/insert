import { Anchor, Box, DatePicker, HelpText, Label, Stack } from "@insert-ui/react";
import { useId } from "react";

export default function PositionDatePickers() {
  const idOne = useId();
  const helpOne = useId();
  const idTwo = useId();
  const helpTwo = useId();

  return (
    <Stack gap="space80" orientation="vertical">
      <Box>
        <Label htmlFor={idOne}>When was the NAACP Legal Defense Fund (LDF) founded?</Label>
        <DatePicker aria-describedby={helpOne} id={idOne} />
        <HelpText id={helpOne}>
          Enter a date above.{" "}
          <Anchor
            href="https://www.naacpldf.org/about-us/history/"
            i18nExternalLinkLabel="(external link)"
            showExternal
          >
            Read more about the NAACP LDF
          </Anchor>
        </HelpText>
      </Box>
      <Box>
        <Label htmlFor={idTwo}>
          When did Thurgood Marshall become the first African American Supreme Court Justice?
        </Label>
        <DatePicker aria-describedby={helpTwo} id={idTwo} />
        <HelpText id={helpTwo}>
          Enter a date above.{" "}
          <Anchor
            href="https://constitutioncenter.org/blog/thurgood-marshalls-unique-supreme-court-legacy"
            i18nExternalLinkLabel="(external link)"
            showExternal
          >
            Read more about Marshall&apos;s legacy
          </Anchor>
        </HelpText>
      </Box>
    </Stack>
  );
}
