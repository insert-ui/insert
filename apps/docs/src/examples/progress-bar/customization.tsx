import {
  Box,
  Button,
  DetailText,
  ProgressBar,
  ProgressBarFill,
  ProgressBarLabel,
  Stack,
  Text,
} from "@insert-ui/react";
import { useId, useState } from "react";

export default function CustomDownloads() {
  const first = useId();
  const second = useId();
  const help = useId();
  const [value, setValue] = useState(0);

  function simulateProgress() {
    if (value === 100) {
      return;
    }

    const timer = setTimeout(() => setValue(Math.min(100, value + 10)), 600);

    return () => clearTimeout(timer);
  }

  return (
    <Stack alignItems="stretch" gap="space60" orientation="vertical">
      <Box>
        <ProgressBarLabel fontSize="fontSize50" htmlFor={first}>
          Downloading more RAM…
        </ProgressBarLabel>
        <ProgressBar
          aria-describedby={help}
          backgroundColor="colorBackgroundPrimaryWeakest"
          id={first}
          ref={simulateProgress}
          value={value}
        >
          <ProgressBarFill
            backgroundColor="colorBackgroundPrimaryStrong"
            borderRadius="borderRadius0"
          />
        </ProgressBar>
        <DetailText id={help}>
          Increasing your RAM helps your computer run faster. {value}% complete.
        </DetailText>
      </Box>
      <Box>
        <ProgressBarLabel
          element="PROGGER_LABEL"
          fontSize="fontSize50"
          htmlFor={second}
          valueLabel={
            <Text as="span" fontSize="fontSize50">
              {value}%
            </Text>
          }
        >
          Custom download
        </ProgressBarLabel>
        <ProgressBar
          aria-describedby={help}
          backgroundColor="colorBackgroundPrimaryWeakest"
          element="PROGGER"
          id={second}
          value={value}
        >
          <ProgressBarFill
            backgroundColor="colorBackgroundPrimaryStrong"
            borderRadius="borderRadius0"
          />
        </ProgressBar>
      </Box>
      <Box>
        <Button disabled={value < 100} onPress={() => setValue(0)}>
          Restart progress
        </Button>
      </Box>
    </Stack>
  );
}
