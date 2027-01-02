import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Label as FieldLabel } from "react-aria-components/Label";
import {
  Box,
  DatePicker,
  HelpText,
  Icon,
  Combobox,
  ComboboxInput,
  ComboboxPopover,
  ComboboxListbox,
  ComboboxListboxOption,
  Label,
  Stack,
  TimePicker,
} from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import { useRef, useId, useState, useSyncExternalStore } from "react";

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

  const container = useRef<HTMLDivElement>(null);

  return (
    <Stack
      as="form"
      gap="space60"
      onSubmit={(event) => event.preventDefault()}
      orientation="vertical"
    >
      <Box ref={container}>
        <UNSAFE_PortalProvider getContainer={() => container.current}>
          <Combobox
            allowsCustomValue
            inputValue={range}
            isDisabled={!hydrated}
            name="range"
            onInputChange={setRange}
          >
            <Box
              as={FieldLabel}
              display="block"
              fontWeight="fontWeightMedium"
              marginBottom="space20"
            >
              Date range
            </Box>
            <ComboboxInput insertAfter={<Icon decorative icon={IconCalendar} />} />
            <ComboboxPopover>
              <ComboboxListbox>
                {["Last 7 days", "Last 30 days", "Last 6 months", "Custom"].map((option) => (
                  <ComboboxListboxOption id={option} key={option}>
                    {option}
                  </ComboboxListboxOption>
                ))}
              </ComboboxListbox>
            </ComboboxPopover>
          </Combobox>
        </UNSAFE_PortalProvider>
      </Box>
      {range === "Custom" && (
        <>
          <HelpText id={id + "-help"}>Use your local time zone for both dates and times.</HelpText>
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
