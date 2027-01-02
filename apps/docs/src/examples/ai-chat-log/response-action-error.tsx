import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import IconSend from "@tabler/icons-react/icons/IconSend";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  Anchor,
  Box,
  Button,
  Callout,
  CalloutHeading,
  CalloutText,
  ChatComposer,
  ChatComposerActionGroup,
  ChatComposerContainer,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  return (
    <>
      <AIChatLog aria-label="Response action error">
        <AIChatMessage variant="user">
          <AIChatMessageAuthor>You</AIChatMessageAuthor>
          <AIChatMessageBody>Message filtered (30007)</AIChatMessageBody>
        </AIChatMessage>
        <AIChatMessage variant="bot">
          <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
          <AIChatMessageBody>
            We recommend reviewing our guidelines on filtering and scaling to better manage high
            volumes of messages.
            <Box paddingY="space50">
              <Box display="flex" flexWrap="wrap" gap="space30">
                <Button size="rounded_small" variant="secondary">
                  30008
                </Button>
                <Button size="rounded_small" variant="secondary">
                  30007
                </Button>
                <Button size="rounded_small" variant="secondary">
                  30009
                </Button>
              </Box>
            </Box>
            <Callout i18nLabel="Error" variant="error">
              <CalloutHeading as="h3">The action couldn’t be completed.</CalloutHeading>
              <CalloutText>
                Try again. If the problem continues,{" "}
                <Anchor href="https://help.twilio.com">contact us</Anchor>.
              </CalloutText>
            </Callout>
          </AIChatMessageBody>
        </AIChatMessage>
      </AIChatLog>
      <Box marginTop="space70">
        <ChatComposerContainer variant="contained">
          <ChatComposer
            ariaLabel="Message"
            config={{
              namespace: "response-action-error",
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
