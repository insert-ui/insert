import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  Box,
  Button,
  Paragraph,
} from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="Response buttons">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          <Paragraph>What would you like to do next?</Paragraph>
          <Box paddingY="space50">
            <Box display="flex" flexWrap="wrap" gap="space30">
              <Button size="rounded_small" variant="secondary">
                View Logs
              </Button>
              <Button size="rounded_small" variant="secondary">
                Run Diagnostics
              </Button>
              <Button size="rounded_small" variant="secondary">
                Submit Bug Report
              </Button>
            </Box>
          </Box>
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
