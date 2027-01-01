import { Box, InputBox, Label, Option, Select } from "@insert-ui/react";
import { useId } from "react";

export default function PositioningFormFieldsExample() {
  const id = useId();

  return (
    <>
      <Box marginBottom="space80">
        <Label htmlFor={id + "-voice_callback_method"}>HTTP method</Label>
        <Select id={id + "-voice_callback_method"} required>
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
      </Box>
      <Box>
        <Label htmlFor={id + "-voice_callback"}>Primary Voice callback</Label>
        <InputBox>
          <Box
            as="input"
            background="none"
            border="none"
            color="colorText"
            flex="1"
            id={id + "-voice_callback"}
            minWidth="size0"
            name="voice_callback"
            padding="space30"
            placeholder="https://demo.twilio.com/welcome/voice/"
            required
            type="text"
          />
        </InputBox>
      </Box>
    </>
  );
}
