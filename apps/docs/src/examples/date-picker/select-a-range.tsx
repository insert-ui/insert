import { Box, DatePicker, Label, Stack } from "@insert-ui/react";
import { useId, useState } from "react";

export default function SelectARange() {
  const [startDate, setStartDate] = useState("");
  const startId = useId();
  const endId = useId();

  return (
    <Stack gap="space80" orientation={["vertical", "horizontal"]}>
      <Box>
        <Label htmlFor={startId}>Start date</Label>
        <DatePicker id={startId} onChange={(evt) => setStartDate(evt.target.value)} />
      </Box>
      <Box>
        <Label htmlFor={endId}>End date</Label>
        <DatePicker id={endId} min={startDate} />
      </Box>
    </Stack>
  );
}
