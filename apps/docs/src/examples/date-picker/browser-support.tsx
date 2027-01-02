import { Box, Stack } from "@insert-ui/react";

export default function BrowserSupport() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box
        alt="Chrome and Edge show a calendar icon and a Today button."
        as="img"
        minWidth="size0"
        objectFit="contain"
        src="/date-picker/chrome.png"
      />
      <Box
        alt="Safari has a circular button between the month arrows."
        as="img"
        minWidth="size0"
        objectFit="contain"
        src="/date-picker/safari.png"
      />
      <Box
        alt="Firefox shows month arrows without a shortcut to today."
        as="img"
        minWidth="size0"
        objectFit="contain"
        src="/date-picker/firefox.png"
      />
    </Stack>
  );
}
