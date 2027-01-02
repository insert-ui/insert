import { useState } from "react";
import IconRefresh from "@tabler/icons-react/icons/IconRefresh";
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
  const [retried, setRetried] = useState(false);

  return (
    <>
      <AIChatLog aria-label="Generation error">
        <AIChatMessage variant="user">
          <AIChatMessageAuthor>You</AIChatMessageAuthor>
          <AIChatMessageBody>Message filtered (30007)</AIChatMessageBody>
        </AIChatMessage>
        <AIChatMessage variant="bot">
          <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
          {retried ? (
            <AIChatMessageBody>
              Code 30007 means the carrier filtered the message.
            </AIChatMessageBody>
          ) : (
            <>
              <AIChatMessageBody>
                <Callout i18nLabel="Error" variant="error">
                  <CalloutHeading as="h3">There was an error generating a response.</CalloutHeading>
                  <CalloutText>
                    Try again. If the problem continues,{" "}
                    <Anchor href="https://help.twilio.com">contact us</Anchor>.
                  </CalloutText>
                </Callout>
              </AIChatMessageBody>
              <AIChatMessageActionGroup>
                <AIChatMessageActionCard aria-label="Response actions">
                  <Button onPress={() => setRetried(true)} size="reset" variant="reset">
                    <Icon decorative icon={IconRefresh} />
                    Regenerate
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
              namespace: "generation-error",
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
