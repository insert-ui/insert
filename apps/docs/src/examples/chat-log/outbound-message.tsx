import { ChatBubble, ChatLog, ChatMessage } from "@insert-ui/react";

export default function OutboundMessageExample() {
  return (
    <ChatLog aria-label="Outbound message">
      <ChatMessage variant="outbound">
        <ChatBubble>Howdy!</ChatBubble>
      </ChatMessage>
    </ChatLog>
  );
}
