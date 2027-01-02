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
          {["Start", "End"].map((label) => (
            <Stack gap="space80" key={label} orientation={["vertical", "horizontal"]}>
              <Box>
                <Label htmlFor={id + label + "-date"}>{label} date</Label>
                <DatePicker
                  aria-describedby={id + "-help"}
                  id={id + label + "-date"}
                  name={label + "Date"}
                />
              </Box>
              <Box>
                <Label htmlFor={id + label + "-time"}>{label} time</Label>
                <TimePicker
                  aria-describedby={id + "-help"}
                  id={id + label + "-time"}
                  name={label + "Time"}
                />
              </Box>
            </Stack>
          ))}
        </>
      )}
    </Stack>
  );
}
