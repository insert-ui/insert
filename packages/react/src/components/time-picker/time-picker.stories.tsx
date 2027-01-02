import {
  Box,
  Icon,
  Label,
  RequiredDot,
  Stack,
  Text,
  TimePicker,
  type TimePickerProps,
  formatReturnTime,
} from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Time Picker" });

function Fields({ variant }: Pick<TimePickerProps, "variant">) {
  const inverse = variant === "inverse";
  const color = inverse ? "colorTextInverse" : "colorText";

  return (
    <Stack
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={color}
      gap="space60"
      orientation="vertical"
      padding="space60"
    >
      <Text as="p" color={color}>
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Box>
        <Label htmlFor="appointment" variant={variant}>
          What time is your appointment?
        </Label>
        <TimePicker aria-describedby="hint" id="appointment" variant={variant} />
        <Text as="p" color={color} id="hint">
          Select a time.
        </Text>
      </Box>
      <Box>
        <Label htmlFor="end" required variant={variant}>
          What time is your workday over?
        </Label>
        <TimePicker id="end" required variant={variant} />
      </Box>
      <Box>
        <Label htmlFor="start" variant={variant}>
          When does your workday start?
        </Label>
        <TimePicker aria-describedby="error" hasError id="start" variant={variant} />
        <Text as="p" color={color} id="error">
          <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> Select a time.
        </Text>
      </Box>
      <Box>
        <Label disabled htmlFor="curfew" variant={variant}>
          Set a curfew for your child
        </Label>
        <TimePicker disabled id="curfew" variant={variant} />
      </Box>
      <Box>
        <Label htmlFor="favorite" variant={variant}>
          What’s your favorite time of day?
        </Label>
        <TimePicker id="favorite" readOnly value="13:00" variant={variant} />
      </Box>
      <Box>
        <Label htmlFor="update" variant={variant}>
          When should we reach out to you for an update?
        </Label>
        <TimePicker
          _focus={{ fontWeight: "fontWeightBold" }}
          defaultValue="12:47"
          fontSize={["fontSize30", "fontSize40"]}
          id="update"
          variant={variant}
        />
      </Box>
      <Box>
        <Label htmlFor="custom" variant={variant}>
          What time is it locally?
        </Label>
        <TimePicker
          element="CUSTOM_TIME"
          fontWeight="fontWeightBold"
          id="custom"
          paddingLeft="space60"
          variant={variant}
        />
      </Box>
    </Stack>
  );
}

export const Default = meta.story({ render: () => <Fields variant="default" /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });

function BirthTime() {
  const [time, setTime] = useState("");

  return (
    <Box>
      <Label htmlFor="birth">What time were you born?</Label>
      <TimePicker id="birth" onChange={(event) => setTime(event.currentTarget.value)} />
      <output htmlFor="birth">{time && formatReturnTime(time, "hh:mm aa")}</output>
    </Box>
  );
}

export const Formatted = meta.story({ render: () => <BirthTime /> });
