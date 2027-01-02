import {
  ChatBubble,
  ChatLog,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
} from "@insert-ui/react";

export default function OutboundMetadataExample() {
  return (
    <ChatLog aria-label="Outbound metadata">
      <ChatMessage variant="outbound">
        <ChatBubble>Will this presentation be recorded?</ChatBubble>
        <ChatMessageMeta aria-label="said by you at 4:27 PM">
          <ChatMessageMetaItem>4:27 PM</ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>
  );
}
