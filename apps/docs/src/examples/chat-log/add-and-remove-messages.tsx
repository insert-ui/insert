import {
  Button,
  ChatBubble,
  ChatLogger,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
  type MessageVariants,
  Stack,
  useChatLogger,
} from "@insert-ui/react";

function message(text: string, variant: MessageVariants) {
  const inbound = variant === "inbound";

  return {
    content: (
      <ChatMessage variant={variant}>
        <ChatBubble>{text}</ChatBubble>
        <ChatMessageMeta
          aria-label={inbound ? "Said by Gibby Radki at 12:00 AM" : "Said by you at 12:00 AM"}
        >
          <ChatMessageMetaItem>{inbound && "Gibby Radki ・ "}12:00 AM</ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    ),
    variant,
  };
}

const greetings = [
  message("Hello", "inbound"),
  message("Hi there", "outbound"),
  message("Greetings", "inbound"),
  message("Good to meet you", "outbound"),
] as const;

export default function AddAndRemoveMessages() {
  const { chats, clear, pop, push } = useChatLogger(greetings[0], greetings[1]);

  return (
    <Stack gap="space40" orientation="vertical">
      <Stack gap="space30" orientation="horizontal">
        <Button onPress={() => push(greetings[chats.length % greetings.length]!)} variant="primary">
          Push Chat
        </Button>
        <Button onPress={() => pop()} variant="primary">
          Pop Chat
        </Button>
        <Button onPress={clear} variant="primary">
          Clear Chat
        </Button>
      </Stack>
      <ChatLogger aria-label="Greetings" chats={chats} />
    </Stack>
  );
}
