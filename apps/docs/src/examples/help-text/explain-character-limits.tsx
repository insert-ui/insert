import { Box, HelpText, Input, Label, Text } from "@insert-ui/react";
import { useId, useState } from "react";

export default function ExplainCharacterLimits() {
  const id = useId();

  const [title, setTitle] = useState("");

  return (
    <Box display="grid" gap="space60">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Box>
          <Label htmlFor={id}>Job title</Label>
          <Input
            aria-describedby={id + "-help"}
            id={id}
            maxLength={60}
            onChange={(event) => setTitle(event.currentTarget.value)}
            type="text"
            value={title}
          />
          <HelpText id={id + "-help"}>
            Use up to 60 characters so the title fits on the badge. {60 - title.length} characters
            left.
          </HelpText>
        </Box>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Box>
          <Label htmlFor={id + "-other"}>Abbreviated country</Label>
          <Input id={id + "-other"} maxLength={2} type="text" />
        </Box>
      </Box>
    </Box>
  );
}
