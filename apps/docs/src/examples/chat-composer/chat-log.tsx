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
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import {
  Box,
  ScreenReaderOnly,
  Button,
  ChatComposer,
  ChatComposerActionGroup,
  ChatComposerContainer,
  ChatBubble,
  ChatLogger,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
  Icon,
  useChatLogger,
  Avatar,
  ChatBookend,
  ChatBookendItem,
  ChatEvent,
  ChatAttachment,
  ChatAttachmentLink,
  ChatAttachmentDescription,
} from "@insert-ui/react";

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
  const editor = useRef<LexicalEditor>(null);

  const follow = useRef(true);
  const [message, setMessage] = useState("");

  const { chats, push } = useChatLogger(
    {
      content: (
        <ChatBookend>
          <ChatBookendItem>Today</ChatBookendItem>
          <ChatBookendItem>
            <strong>Chat Started</strong>・3:34 PM
          </ChatBookendItem>
        </ChatBookend>
      ),
    },
    {
      content: (
        <ChatMessage variant="inbound">
          <ChatBubble>Quisque ullamcorper ipsum vitae lorem euismod sodales.</ChatBubble>
          <ChatBubble>
            <ChatAttachment attachmentIcon={<Icon decorative icon={IconDownload} />}>
              <ChatAttachmentLink href="#">Document-FINAL.doc</ChatAttachmentLink>
              <ChatAttachmentDescription>123 MB</ChatAttachmentDescription>
            </ChatAttachment>
          </ChatBubble>
          <ChatMessageMeta aria-label="said by Gibby Radki at 5:04pm">
            <ChatMessageMetaItem>Gibby Radki ・ 5:04 PM</ChatMessageMetaItem>
          </ChatMessageMeta>
        </ChatMessage>
      ),
      variant: "inbound",
    },
    {
      content: (
        <ChatEvent>
          <strong>Lauren Gardner</strong> has joined the chat ・ 4:26 PM
        </ChatEvent>
      ),
    },
    {
      content: (
        <ChatMessage variant="inbound">
          <ChatBubble>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</ChatBubble>
          <ChatMessageMeta aria-label="said by Lauren Gardner at 4:30pm">
            <ChatMessageMetaItem>
              <Avatar aria-hidden="true" name="Lauren Gardner" size="sizeIcon20" />
              Lauren Gardner ・ 4:30 PM
            </ChatMessageMetaItem>
          </ChatMessageMeta>
        </ChatMessage>
      ),
      variant: "inbound",
    },
  );

  function send() {
    if (!message.trim() || editor.current?.isComposing()) {
      return;
    }

    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" });
    push({
      content: (
        <ChatMessage variant="outbound">
          <ChatBubble>{message}</ChatBubble>
          <ChatMessageMeta aria-label={"You said at " + time}>
            <ChatMessageMetaItem>{time}</ChatMessageMetaItem>
          </ChatMessageMeta>
        </ChatMessage>
      ),
      variant: "outbound",
    });
    editor.current?.dispatchCommand(CLEAR_EDITOR_COMMAND, undefined);
  }

  return (
    <Box>
      <ChatLogger
        aria-label="Support"
        chats={chats}
        maxHeight="size50"
        onScroll={({ currentTarget: log }) => {
          follow.current = log.scrollHeight - log.scrollTop - log.clientHeight < 2;
        }}
        overflowY="auto"
        ref={(log) => {
          if (log && follow.current) {
            log.scrollTop = log.scrollHeight;
          }
        }}
        tabIndex={0}
      />
      <ChatComposerContainer>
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
          <Button aria-label="Attach files to the message" size="icon" variant="secondary_icon">
            <Icon decorative icon={IconPaperclip} />
          </Button>
          <Button aria-label="Send" onPress={send} size="icon" variant="primary_icon">
            <Icon decorative icon={IconSend} />
          </Button>
        </ChatComposerActionGroup>
      </ChatComposerContainer>
    </Box>
  );
}
