import {
  Button,
  ChatComposer,
  ChatComposerContainer,
  ChatComposerActionGroup,
  Icon,
} from "@insert-ui/react";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import IconSend from "@tabler/icons-react/icons/IconSend";

export default function Example() {
  return (
    <ChatComposerContainer variant="contained">
      <ChatComposer
        ariaLabel="Contained message"
        config={{
          namespace: "customer-chat",
          onError(error) {
            throw error;
          },
        }}
        initialValue="This is my initial value"
      />
      <ChatComposerActionGroup aria-label="Message actions">
        <Button aria-label="Attach files to the message" size="icon" variant="secondary_icon">
          <Icon decorative icon={IconPaperclip} />
        </Button>
        <Button aria-label="Send" size="icon" variant="primary_icon">
          <Icon decorative icon={IconSend} />
        </Button>
      </ChatComposerActionGroup>
    </ChatComposerContainer>
  );
}
