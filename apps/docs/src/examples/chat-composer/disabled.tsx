import { useState } from "react";
import {
  Button,
  ChatComposer,
  ChatComposerContainer,
  ChatComposerActionGroup,
  Icon,
  Box,
} from "@insert-ui/react";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import IconSend from "@tabler/icons-react/icons/IconSend";

export default function Example() {
  const [disabled, setDisabled] = useState(true);

  return (
    <>
      <Box as="label" display="block" marginBottom="space50">
        <input
          checked={disabled}
          onChange={(event) => setDisabled(event.target.checked)}
          type="checkbox"
        />{" "}
        Disable input
      </Box>
      <ChatComposerContainer variant="contained">
        <ChatComposer
          ariaLabel="Disabled message"
          config={{
            namespace: "customer-chat",
            onError(error) {
              throw error;
            },
          }}
          disabled={disabled}
          initialValue="This is my initial value"
        />
        <ChatComposerActionGroup aria-label="Message actions">
          <Button
            aria-label="Attach files to the message"
            disabled={disabled}
            size="icon"
            variant="secondary_icon"
          >
            <Icon decorative icon={IconPaperclip} />
          </Button>
          <Button aria-label="Send" disabled={disabled} size="icon" variant="primary_icon">
            <Icon decorative icon={IconSend} />
          </Button>
        </ChatComposerActionGroup>
      </ChatComposerContainer>
    </>
  );
}
