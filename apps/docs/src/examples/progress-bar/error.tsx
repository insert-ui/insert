import { Box, Button, HelpText, ProgressBar, ProgressBarLabel } from "@insert-ui/react";
import { useId, useState } from "react";

export default function RetryUpload() {
  const id = useId();
  const help = useId();
  const [retrying, setRetrying] = useState(false);

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <ProgressBarLabel htmlFor={id} valueLabel={retrying ? undefined : "50%"}>
        {retrying ? "Uploading mtn_sunrise.png…" : "mtn_sunrise.png"}
      </ProgressBarLabel>
      <ProgressBar
        aria-describedby={help}
        hasError={!retrying}
        id={id}
        isIndeterminate={retrying}
        value={50}
      />
      <HelpText variant={retrying ? "default" : "error"}>
        <Box as="span" id={help} role="status">
          {retrying ? "Retrying upload…" : "Upload failed."}
        </Box>{" "}
        <Button loading={retrying} onPress={() => setRetrying(true)} variant="link">
          Retry upload
        </Button>
      </HelpText>
    </Box>
  );
}
