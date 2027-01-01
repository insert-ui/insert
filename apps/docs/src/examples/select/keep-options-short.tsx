import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function KeepOptionsShortExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <Label htmlFor={id + "-option_text_do"}>HTTP method</Label>
        <Select id={id + "-option_text_do"} name="option_text_do">
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Label htmlFor={id + "-option_text_dont"}>Voice URL</Label>
        <Select id={id + "-option_text_dont"} name="option_text_dont">
          <Option value="demo">{"https://demo.twilio.com/welcome/voice/"}</Option>
          <Option value="test-one">
            {"https://test.twilio.com/welcome/voice/long-test/too-long/text-continuing"}
          </Option>
          <Option value="test-two">
            {
              "https://test.twilio.com/welcome/voice/long-test/too-long/text-continuing/still-continuing"
            }
          </Option>
        </Select>
      </Box>
    </Box>
  );
}
