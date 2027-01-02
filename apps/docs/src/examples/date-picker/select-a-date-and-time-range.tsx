import { Box, DatePicker, Icon, Input, Label, Stack } from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import { useId, useState } from "react";

export default function DateTimeRange() {
  const id = useId();
  const [range, setRange] = useState("");
  const [start, setStart] = useState("");

  return (
    <Stack gap="space60" orientation="vertical">
      <Box>
        <Label htmlFor={id}>Date range</Label>
        <Input
          id={id}
          insertAfter={<Icon decorative icon={IconCalendar} />}
          list={id + "-options"}
          onChange={(event) => setRange(event.currentTarget.value)}
          value={range}
        />
        <datalist id={id + "-options"}>
          <option value="Last 7 days" />
          <option value="Last 30 days" />
          <option value="Last 6 months" />
          <option value="Custom" />
        </datalist>
      </Box>
      {range === "Custom" && (
        <>
          <Stack gap="space80" orientation={["vertical", "horizontal"]}>
            <Box>
              <Label htmlFor={id + "-start"}>Start date</Label>
              <DatePicker
                id={id + "-start"}
                onChange={(event) => setStart(event.currentTarget.value)}
                value={start}
              />
            </Box>
            <Box>
              <Label htmlFor={id + "-start-time"}>Start time</Label>
              <Input id={id + "-start-time"} type="time" />
            </Box>
          </Stack>
          <Stack gap="space80" orientation={["vertical", "horizontal"]}>
            <Box>
              <Label htmlFor={id + "-end"}>End date</Label>
              <DatePicker id={id + "-end"} min={start} />
            </Box>
            <Box>
              <Label htmlFor={id + "-end-time"}>End time</Label>
              <Input id={id + "-end-time"} type="time" />
            </Box>
          </Stack>
        </>
      )}
    </Stack>
  );
}
