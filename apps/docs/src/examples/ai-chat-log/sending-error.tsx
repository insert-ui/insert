import { useState } from "react";
import IconThumbUp from "@tabler/icons-react/icons/IconThumbUp";
import IconThumbDown from "@tabler/icons-react/icons/IconThumbDown";
import IconRepeat from "@tabler/icons-react/icons/IconRepeat";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import IconSend from "@tabler/icons-react/icons/IconSend";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageActionCard,
  AIChatMessageActionGroup,
  AIChatMessageAuthor,
  AIChatMessageBody,
  Box,
  Button,
  ChatComposer,
  ChatComposerActionGroup,
  ChatComposerContainer,
  HelpText,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  const [retried, setRetried] = useState(false);

  return (
    <>
      <AIChatLog aria-label="Sending error">
        <AIChatMessage variant="bot">
          <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
          <AIChatMessageBody>
            Messages from +1 234-292-2349 are failing due to the following top 3 errors which
            occurred in the past 7 days:
            <Box paddingY="space50">
              <Box display="flex" flexWrap="wrap" gap="space30">
                <Button size="rounded_small" variant="secondary">
                  30007
                </Button>
                <Button size="rounded_small" variant="secondary">
                  30034
                </Button>
                <Button size="rounded_small" variant="secondary">
                  30024
                </Button>
              </Box>
            </Box>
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
          <AIChatMessageBody>Can you help me check SMS delivery?</AIChatMessageBody>
          {retried ? (
            <Box role="status">Sent</Box>
          ) : (
            <>
              <AIChatMessageActionGroup>
                <AIChatMessageActionCard aria-label="Delivery status">
                  <HelpText marginTop="space0" variant="error">
                    Message failed to send
                  </HelpText>
                  <Button onPress={() => setRetried(true)} size="reset" variant="reset">
                    <Icon decorative icon={IconRepeat} />
                    Try again
                  </Button>
                </AIChatMessageActionCard>
              </AIChatMessageActionGroup>
            </>
          )}
        </AIChatMessage>
      </AIChatLog>
      <Box marginTop="space70">
        <ChatComposerContainer variant="contained">
          <ChatComposer
            ariaLabel="Message"
            config={{
              namespace: "sending-error",
              onError: (error) => {
                throw error;
              },
            }}
            maxHeight="size10"
            placeholder="Type here..."
          >
            <ClearEditorPlugin />
          </ChatComposer>
          <ChatComposerActionGroup aria-label="Message actions">
            <Button size="icon" variant="secondary_icon">
              <Icon icon={IconPaperclip} title="Attach a file" />
            </Button>
            <Button size="icon" variant="primary_icon">
              <Icon icon={IconSend} title="Send" />
            </Button>
          </ChatComposerActionGroup>
        </ChatComposerContainer>
      </Box>
    </>
  );
}
