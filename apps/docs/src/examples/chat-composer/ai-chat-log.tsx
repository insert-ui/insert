import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getRoot,
  CLEAR_EDITOR_COMMAND,
  COMMAND_PRIORITY_HIGH,
  KEY_ENTER_COMMAND,
  type LexicalEditor,
} from "lexical";
import { useId, useRef, useState } from "react";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import IconSend from "@tabler/icons-react/icons/IconSend";
import IconDots from "@tabler/icons-react/icons/IconDots";
import IconHistory from "@tabler/icons-react/icons/IconHistory";
import IconThumbUp from "@tabler/icons-react/icons/IconThumbUp";
import IconThumbDown from "@tabler/icons-react/icons/IconThumbDown";
import { MenuTrigger, Menu, MenuItem } from "react-aria-components/Menu";
import { Button as MenuButton } from "react-aria-components/Button";
import { Popover } from "react-aria-components/Popover";
import {
  Box,
  ScreenReaderOnly,
  Button,
  ChatComposer,
  ChatComposerActionGroup,
  ChatComposerContainer,
  AIChatMessageBody,
  AIChatLogger,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageActionCard,
  AIChatMessageActionGroup,
  Icon,
  useAIChatLogger,
  ChatComposerActionRow,
  Tooltip,
  TooltipTrigger,
  Stack,
} from "@insert-ui/react";

function Feedback() {
  const [helpful, setHelpful] = useState<boolean>();

  return (
    <AIChatMessageActionGroup>
      <AIChatMessageActionCard aria-label="Feedback form">
        Is this helpful?
        <Button
          aria-label="This is a helpful response"
          aria-pressed={helpful === true}
          onPress={() => setHelpful(true)}
          size="icon"
          variant="secondary_icon"
        >
          <Icon decorative icon={IconThumbUp} />
        </Button>
        <Button
          aria-label="This is not a helpful response"
          aria-pressed={helpful === false}
          onPress={() => setHelpful(false)}
          size="icon"
          variant="secondary_icon"
        >
          <Icon decorative icon={IconThumbDown} />
        </Button>
      </AIChatMessageActionCard>
    </AIChatMessageActionGroup>
  );
}

function EnterKeySubmitPlugin({ id, send }: { id: string; send: () => void }) {
  const [editor] = useLexicalComposerContext();

  return (
    <ScreenReaderOnly
      id={id}
      ref={(node) => {
        if (!node) {
          return;
        }

        return editor.registerCommand(
          KEY_ENTER_COMMAND,
          (event) => {
            if (
              !event ||
              event.shiftKey ||
              event.ctrlKey ||
              event.isComposing ||
              editor.isComposing()
            ) {
              return false;
            }

            event.preventDefault();
            event.stopPropagation();
            send();

            return true;
          },
          COMMAND_PRIORITY_HIGH,
        );
      }}
    >
      Press Enter to send. Press Shift and Enter to start another line.
    </ScreenReaderOnly>
  );
}

export default function Conversation() {
  const help = useId();
  const preferences = useId();
  const editor = useRef<LexicalEditor>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const historyRequested = useRef(false);
  const follow = useRef(true);
  const [message, setMessage] = useState("");

  const { aiChats, push } = useAIChatLogger(
    {
      content: (
        <AIChatMessage variant="user">
          <AIChatMessageAuthor avatarName="Gibby Radki">You</AIChatMessageAuthor>
          <AIChatMessageBody timestamp="2:36 PM">
            Hi, I am getting error codes when sending an SMS.
          </AIChatMessageBody>
        </AIChatMessage>
      ),
      variant: "user",
    },
    {
      content: (
        <AIChatMessage variant="bot">
          <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
          <AIChatMessageBody>
            Error codes can be returned from various parts of the process. What error codes are you
            encountering?
            <Stack
              aria-label="Error codes"
              gap="space20"
              marginTop="space50"
              orientation="horizontal"
              role="group"
            >
              {["30007", "30008", "30009"].map((code) => (
                <Button
                  key={code}
                  onPress={() =>
                    editor.current?.update(() => {
                      $getRoot().selectEnd().insertText(code);
                    })
                  }
                  size="rounded_small"
                  variant="secondary"
                >
                  {code}
                </Button>
              ))}
            </Stack>
          </AIChatMessageBody>
          <Feedback />
        </AIChatMessage>
      ),
      variant: "bot",
    },
  );

  function send() {
    if (!message.trim() || editor.current?.isComposing()) {
      return;
    }

    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" });
    push({
      content: (
        <AIChatMessage variant="user">
          <AIChatMessageAuthor avatarName="Gibby Radki">You</AIChatMessageAuthor>
          <AIChatMessageBody timestamp={time}>{message}</AIChatMessageBody>
        </AIChatMessage>
      ),
      variant: "user",
    });
    editor.current?.dispatchCommand(CLEAR_EDITOR_COMMAND, undefined);
  }

  return (
    <Box>
      <AIChatLogger
        aiChats={aiChats}
        aria-label="AI assistant"
        maxHeight="size50"
        onScroll={({ currentTarget: log }) => {
          follow.current = log.scrollHeight - log.scrollTop - log.clientHeight < 2;
        }}
        overflowY="auto"
        ref={(log) => {
          scroller.current = log;

          if (log && follow.current) {
            log.scrollTop = log.scrollHeight;
          }
        }}
        tabIndex={0}
      />
      <ChatComposerContainer variant="contained">
        <ChatComposer
          aria-describedby={help}
          ariaLabel="Message"
          config={{
            namespace: "customer-chat",
            onError(error) {
              throw error;
            },
          }}
          editorInstanceRef={editor}
          maxHeight="size10"
          onChange={(state) => setMessage(state.read(() => $getRoot().getTextContent()))}
          placeholder="Type here..."
        >
          <ClearEditorPlugin />
          <EnterKeySubmitPlugin id={help} send={send} />
        </ChatComposer>
        <ChatComposerActionGroup aria-label="Message actions">
          <Button aria-label="Send" onPress={send} size="icon" variant="primary_icon">
            <Icon decorative icon={IconSend} />
          </Button>
        </ChatComposerActionGroup>
        <ChatComposerActionRow aria-label="More actions">
          <Button
            aria-label="Attach a file to your message"
            size="circle_small"
            variant="secondary"
          >
            <Icon decorative icon={IconPaperclip} />
          </Button>
          <TooltipTrigger>
            <Button
              aria-label="Chat history"
              onPress={() => scroller.current?.focus()}
              size="circle_small"
              variant="secondary"
            >
              <Icon decorative icon={IconHistory} />
            </Button>
            <Tooltip>Chat history</Tooltip>
          </TooltipTrigger>
          <MenuTrigger
            onOpenChange={(open) => {
              if (open) {
                historyRequested.current = false;
              }
            }}
          >
            <Box
              aria-label="More actions"
              as={MenuButton}
              backgroundColor="colorBackgroundBody"
              borderRadius="borderRadiusCircle"
              color="colorText"
              padding="space20"
            >
              <Icon decorative icon={IconDots} />
            </Box>
            <Popover
              restoreFocus={({ defaultTarget }) =>
                historyRequested.current ? scroller.current : defaultTarget
              }
            >
              <Box
                backgroundColor="colorBackgroundBody"
                boxShadow="shadowElevation10"
                color="colorText"
                padding="space30"
              >
                <ScreenReaderOnly id={preferences}>Preferences</ScreenReaderOnly>
                <Menu aria-labelledby={preferences}>
                  <MenuItem
                    onAction={() => {
                      historyRequested.current = true;
                    }}
                  >
                    Chat history
                  </MenuItem>
                  <MenuItem>Contact an agent</MenuItem>
                  <MenuItem>Quick Start Guide</MenuItem>
                  <MenuItem>Privacy Policy</MenuItem>
                  <MenuItem>Terms of Service</MenuItem>
                </Menu>
              </Box>
            </Popover>
          </MenuTrigger>
        </ChatComposerActionRow>
      </ChatComposerContainer>
    </Box>
  );
}
