import { Box, Stack } from "@insert-ui/react";

export default function BrowserSupport() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box
        alt="Chrome shows a clock button and a scrolling list of times."
        as="img"
        minWidth="size0"
        objectFit="contain"
        src="/time-picker/chrome.png"
      />
      <Box
        alt="Safari shows 12:30 PM without a clock button."
        as="img"
        minWidth="size0"
        objectFit="contain"
        src="/time-picker/safari.png"
      />
      <Box
        alt="Firefox shows empty segments without a clock button."
        as="img"
        minWidth="size0"
        objectFit="contain"
        src="/time-picker/firefox.png"
      />
    </Stack>
  );
}
