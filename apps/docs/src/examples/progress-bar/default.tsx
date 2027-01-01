import { Box, Button, DetailText, Icon, ProgressBar, ProgressBarLabel } from "@insert-ui/react";
import IconCheck from "@tabler/icons-react/icons/IconCheck";
import { useId, useState } from "react";

export default function ReviewSubmission() {
  const id = useId();
  const help = useId();
  const [value, setValue] = useState(5);
  const complete = value >= 100;

  function simulateProgress() {
    if (value === 100) {
      return;
    }

    const timer = setTimeout(() => setValue(Math.min(100, value + 10)), 600);

    return () => clearTimeout(timer);
  }

  return (
    <Box maxWidth="size40">
      <Box marginBottom="space90">
        {complete ? (
          <Box alignItems="center" columnGap="space30" display="flex" role="status">
            <Icon color="colorTextSuccess" decorative icon={IconCheck} size="sizeIcon30" />
            Your submission has been approved!
          </Box>
        ) : (
          <>
            <ProgressBarLabel htmlFor={id} valueLabel={`${value}%`}>
              Reviewing submission…
            </ProgressBarLabel>
            <ProgressBar
              aria-describedby={help}
              id={id}
              ref={simulateProgress}
              value={value}
              valueLabel={`${value}%`}
            />
            <DetailText id={help}>
              Automatically reviewing your submission with our AI agents.
            </DetailText>
          </>
        )}
      </Box>
      <Button disabled={!complete} onPress={() => setValue(0)} variant="primary">
        Restart progress
      </Button>
    </Box>
  );
}
