import IconThumbUp from "@tabler/icons-react/icons/IconThumbUp";
import IconThumbDown from "@tabler/icons-react/icons/IconThumbDown";
import IconRefresh from "@tabler/icons-react/icons/IconRefresh";
import IconCopy from "@tabler/icons-react/icons/IconCopy";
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
  SummaryDetail,
  SummaryDetailContent,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  Text,
} from "@insert-ui/react";

export default function Example() {
  return (
    <>
      <AIChatLog aria-label="Feedback error">
        <AIChatMessage variant="user">
          <AIChatMessageAuthor>You</AIChatMessageAuthor>
          <AIChatMessageBody>Can you help me check SMS delivery?</AIChatMessageBody>
        </AIChatMessage>
        <AIChatMessage variant="bot">
          <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
          <AIChatMessageBody>
            Can you help me check SMS delivery?
            <Box marginTop="space50">
              <SummaryDetail>
                <SummaryDetailHeading>
                  <SummaryDetailToggleButton aria-label="View data sources" />
                  <SummaryDetailHeadingContent>
                    <Text as="p" fontWeight="fontWeightBold">
                      View data sources
                    </Text>
                  </SummaryDetailHeadingContent>
                </SummaryDetailHeading>
                <SummaryDetailContent>Data Content</SummaryDetailContent>
              </SummaryDetail>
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
            <AIChatMessageActionCard aria-label="Response actions">
              <Button size="reset" variant="reset">
                <Icon decorative icon={IconRefresh} />
                Regenerate
              </Button>
              <Button size="reset" variant="reset">
                <Icon decorative icon={IconCopy} />
                Copy
              </Button>
            </AIChatMessageActionCard>
          </AIChatMessageActionGroup>
          <HelpText variant="error">The action couldn’t be completed. Please try again.</HelpText>
        </AIChatMessage>
      </AIChatLog>
      <Box marginTop="space70">
        <ChatComposerContainer variant="contained">
          <ChatComposer
            ariaLabel="Message"
            config={{
              namespace: "feedback-error",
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
