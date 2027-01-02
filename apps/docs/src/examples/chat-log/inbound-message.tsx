import { ChatBubble, ChatLog, ChatMessage } from "@insert-ui/react";

export default function InboundMessageExample() {
  return (
    <ChatLog aria-label="Inbound message">
      <ChatMessage variant="inbound">
        <ChatBubble>Ahoy!</ChatBubble>
      </ChatMessage>
    </ChatLog>
  );
}
