import IconThumbUp from "@tabler/icons-react/icons/IconThumbUp";
import IconThumbDown from "@tabler/icons-react/icons/IconThumbDown";
import { useState } from "react";
import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageActionCard,
  AIChatMessageActionGroup,
  AIChatMessageAuthor,
  AIChatMessageBody,
  AIChatMessageLoading,
  Box,
  Button,
  Icon,
  Paragraph,
} from "@insert-ui/react";

export default function Example() {
  const [stopped, setStopped] = useState(false);

  return (
    <AIChatLog aria-label="Example AI chat log">
      <AIChatMessage variant="user">
        <AIChatMessageAuthor>You</AIChatMessageAuthor>
        <AIChatMessageBody>Hi, I’m getting error codes when sending an SMS.</AIChatMessageBody>
      </AIChatMessage>
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          <Paragraph>
            Error codes can be returned from various parts of the process. What error codes are you
            encountering?
          </Paragraph>
          <Box marginTop="space50">
            <Box display="flex" flexWrap="wrap" gap="space30">
              <Button size="rounded_small" variant="secondary">
                21608
              </Button>
              <Button size="rounded_small" variant="secondary">
                30007
              </Button>
              <Button size="rounded_small" variant="secondary">
                30009
              </Button>
            </Box>
          </Box>
        </AIChatMessageBody>
      </AIChatMessage>
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          Error 21608 means you’re trying to send a message from an unverified number. Is your
          number verified in your Twilio account?
        </AIChatMessageBody>
        <AIChatMessageActionGroup>
          <AIChatMessageActionCard aria-label="Feedback form">
            Is this helpful?
            <Button size="reset" variant="reset">
              <Icon icon={IconThumbUp} title="Helpful" />
            </Button>
            <Button size="reset" variant="reset">
              <Icon icon={IconThumbDown} title="Not helpful" />
            </Button>
          </AIChatMessageActionCard>
        </AIChatMessageActionGroup>
      </AIChatMessage>
      <AIChatMessage variant="user">
        <AIChatMessageAuthor>You</AIChatMessageAuthor>
        <AIChatMessageBody>No, how do I verify it?</AIChatMessageBody>
      </AIChatMessage>
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          {stopped ? (
            "Generation stopped."
          ) : (
            <AIChatMessageLoading
              i18nAIScreenReaderText="AI response"
              i18nStopGeneratingLabel="Stop generating"
              onStopLoading={() => setStopped(true)}
            />
          )}
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
