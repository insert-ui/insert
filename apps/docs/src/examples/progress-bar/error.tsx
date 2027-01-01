import { Box, Button, DetailText, ProgressBar, ProgressBarLabel } from "@insert-ui/react";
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
      <DetailText color={retrying ? "colorTextWeak" : "colorTextError"} id={help} role="status">
        {retrying ? (
          "Retrying upload…"
        ) : (
          <>
            Upload failed.{" "}
            <Button onPress={() => setRetrying(true)} variant="link">
              Retry upload
            </Button>
          </>
        )}
      </DetailText>
    </Box>
  );
}
