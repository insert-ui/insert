import {
  Avatar,
  ChatBubble,
  ChatLog,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
} from "@insert-ui/react";

export default function InboundMetadataExample() {
  return (
    <ChatLog aria-label="Inbound metadata">
      <ChatMessage variant="inbound">
        <ChatBubble>Hello, what can I help you with?</ChatBubble>
        <ChatMessageMeta aria-label="said by Gibby Radki 4 minutes ago">
          <ChatMessageMetaItem>
            <Avatar aria-hidden="true" name="Gibby Radki" size="sizeIcon20" />
            Gibby Radki ・ 4 minutes ago
          </ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>
  );
}
