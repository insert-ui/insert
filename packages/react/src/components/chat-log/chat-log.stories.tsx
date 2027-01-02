import {
  Box,
  Button,
  ChatAttachment,
  ChatAttachmentDescription,
  ChatAttachmentLink,
  ChatBookend,
  ChatBookendItem,
  ChatBubble,
  ChatEvent,
  ChatLog,
  ChatLogger,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
  ComposerAttachmentCard,
  Icon,
  Stack,
  Text,
  TextArea,
  useChatLogger,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import { useRef, useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Chat Log" });

function Conversation() {
  return (
    <ChatLog aria-label="Returns">
      <ChatBookend>
        <ChatBookendItem>Today</ChatBookendItem>
        <ChatBookendItem>Chat started at 3:34 PM</ChatBookendItem>
      </ChatBookend>
      <ChatEvent>Gibby joined the chat</ChatEvent>
      {(["inbound", "outbound"] as const).map((variant) => (
        <ChatMessage key={variant} variant={variant}>
          <ChatBubble>
            {variant === "inbound" ? "Here is our return policy." : "Here is my receipt."}
          </ChatBubble>
          <ChatBubble>
            <ChatAttachment attachmentIcon={<Icon decorative icon={IconDownload} />}>
              <ChatAttachmentLink href="#">
                {variant === "inbound" ? "Return policy.pdf" : "Receipt.pdf"}
              </ChatAttachmentLink>
              <ChatAttachmentDescription>9 MB</ChatAttachmentDescription>
            </ChatAttachment>
          </ChatBubble>
          <ChatMessageMeta
            aria-label={variant === "inbound" ? "Gibby at 3:35 PM" : "You at 3:36 PM"}
          >
            <ChatMessageMetaItem>
              {variant === "inbound" ? "Gibby ・ 3:35 PM" : "3:36 PM"}
            </ChatMessageMetaItem>
          </ChatMessageMeta>
        </ChatMessage>
      ))}
    </ChatLog>
  );
}

export const Returns = meta.story({ render: () => <Conversation /> });

export const RightToLeft = meta.story({
  render: () => (
    <Box dir="rtl" maxWidth="size40">
      <Conversation />
    </Box>
  ),
});

function Attachments() {
  const [attached, setAttached] = useState(true);
  const field = useRef<HTMLTextAreaElement>(null);

  return (
    <Stack gap="space60" orientation="vertical" padding="space70">
      <ComposerAttachmentCard>Policy.pdf</ComposerAttachmentCard>
      {attached && (
        <ComposerAttachmentCard
          i18nDismissLabel="Remove Receipt.pdf"
          onDismiss={() => {
            setAttached(false);
            field.current?.focus();
          }}
        >
          Receipt.pdf
        </ComposerAttachmentCard>
      )}
      <TextArea aria-label="Message" ref={field} />
    </Stack>
  );
}

export const DraftAttachments = meta.story({ render: () => <Attachments /> });

function Updates() {
  const { chats, clear, pop, push } = useChatLogger();

  return (
    <Stack gap="space40" orientation="vertical">
      <Stack gap="space30" orientation="horizontal">
        <Button
          onPress={() =>
            push({
              content: (
                <ChatMessage variant="inbound">
                  <ChatBubble>Message {chats.length + 1}</ChatBubble>
                </ChatMessage>
              ),
              variant: "inbound",
            })
          }
        >
          Receive
        </Button>
        <Button onPress={() => pop()}>Remove last</Button>
        <Button onPress={clear}>Clear</Button>
      </Stack>
      <ChatLogger
        aria-label="Incoming messages"
        chats={chats}
        maxHeight="size40"
        overflowY="auto"
        tabIndex={0}
      />
    </Stack>
  );
}

export const EmptyLog = meta.story({ render: () => <Updates /> });

function Retry() {
  const [sent, setSent] = useState(false);
  const message = useRef<HTMLDivElement>(null);

  return (
    <ChatLog aria-label="Delivery">
      <ChatMessage variant="outbound">
        <ChatBubble ref={message} tabIndex={-1}>
          Can I return this?
        </ChatBubble>
        <ChatMessageMeta aria-label={sent ? "Sent" : "Delivery failed"}>
          <ChatMessageMetaItem>
            {sent ? (
              "Sent"
            ) : (
              <>
                <Text color="colorTextError">Check your connection.</Text>
                <Button
                  onPress={({ target }) => {
                    if (target.matches(":focus")) {
                      message.current?.focus();
                    }

                    setSent(true);
                  }}
                  variant="link"
                >
                  Retry
                </Button>
              </>
            )}
          </ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>
  );
}

export const DeliveryError = meta.story({ render: () => <Retry /> });

export const RetryWithKeyboard = meta.story({
  play: async ({ canvas, mount, userEvent }) => {
    for (const key of ["{Enter}", " "]) {
      await mount(<Retry key={key} />);
      canvas.getByRole("button", { name: "Retry" }).focus();
      await userEvent.keyboard(key);
      await canvas.findByRole("group", { name: "Sent" });

      if (!canvas.getByText("Can I return this?").matches(":focus")) {
        throw new Error("Focus did not return to the message.");
      }
    }
  },
});
