import { Box, DatePicker, Icon, Input, Label, Stack, Text, TimePicker } from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import { useId, useState, useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

export default function DateTimeRange() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const id = useId();
  const [range, setRange] = useState("");
  const [start, setStart] = useState("");

  return (
    <Stack
      as="form"
      gap="space60"
      onSubmit={(event) => event.preventDefault()}
      orientation="vertical"
    >
      <Box>
        <Label htmlFor={id}>Date range</Label>
        <Input
          disabled={!hydrated}
          id={id}
          insertAfter={<Icon decorative icon={IconCalendar} />}
          list={id + "-options"}
          name="range"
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
          <Text as="p" id={id + "-help"}>
            Use your local time zone for both dates and times.
          </Text>
          <Stack gap="space80" orientation={["vertical", "horizontal"]}>
            <Box>
              <Label htmlFor={id + "-start"}>Start date</Label>
              <DatePicker
                aria-describedby={id + "-help"}
                id={id + "-start"}
                name="startDate"
                onChange={(event) => setStart(event.currentTarget.value)}
                value={start}
              />
            </Box>
            <Box>
              <Label htmlFor={id + "-start-time"}>Start time</Label>
              <TimePicker
                aria-describedby={id + "-help"}
                id={id + "-start-time"}
                name="startTime"
              />
            </Box>
          </Stack>
          <Stack gap="space80" orientation={["vertical", "horizontal"]}>
            <Box>
              <Label htmlFor={id + "-end"}>End date</Label>
              <DatePicker
                aria-describedby={id + "-help"}
                id={id + "-end"}
                min={start}
                name="endDate"
              />
            </Box>
            <Box>
              <Label htmlFor={id + "-end-time"}>End time</Label>
              <TimePicker aria-describedby={id + "-help"} id={id + "-end-time"} name="endTime" />
            </Box>
          </Stack>
        </>
      )}
    </Stack>
  );
}
