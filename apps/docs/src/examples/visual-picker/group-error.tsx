import { useId, useState } from "react";
import { VisualPickerCheckboxGroup, VisualPickerCheckbox, Box, Text } from "@insert-ui/react";

const options = [
  { count: 30, name: "SMS" },
  { count: 15, name: "WhatsApp" },
  { count: 7, name: "Email" },
];

export default function GroupErrorExample() {
  const [selection, setSelection] = useState<Array<string>>([]);

  return (
    <VisualPickerCheckboxGroup
      errorText={selection.length === 0 ? "Select a channel." : undefined}
      helpText="The test message will only be sent to test recipients."
      legend="Select a channel to test"
      name={useId()}
      orientation="horizontal"
    >
      {options.map(({ count, name }) => (
        <VisualPickerCheckbox
          checked={selection.includes(name)}
          key={name}
          labelText={name}
          onChange={(event) =>
            setSelection(
              event.currentTarget.checked
                ? [...selection, name]
                : selection.filter((item) => item !== name),
            )
          }
          value={name}
        >
          <Box display="flex" flexDirection="column" gap="space30">
            <Text fontSize="fontSize60" fontWeight="fontWeightSemibold">
              {name}
            </Text>
            <Text color="colorTextWeak">{count} test recipients</Text>
          </Box>
        </VisualPickerCheckbox>
      ))}
    </VisualPickerCheckboxGroup>
  );
}
