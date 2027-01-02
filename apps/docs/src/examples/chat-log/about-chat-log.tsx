import {
  Avatar,
  ChatBubble,
  ChatLog,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
} from "@insert-ui/react";

export default function AboutChatLogExample() {
  return (
    <ChatLog aria-label="About chat log">
      <ChatMessage variant="inbound">
        <ChatBubble>Hello, what can I help you with?</ChatBubble>
        <ChatMessageMeta aria-label="said by Gibby Radki at 3:35 PM">
          <ChatMessageMetaItem>
            <Avatar aria-hidden="true" name="Gibby Radki" size="sizeIcon20" />
            Gibby Radki ・ 3:35 PM
          </ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
      <ChatMessage variant="outbound">
        <ChatBubble>Hi! What is your return policy?</ChatBubble>
        <ChatMessageMeta aria-label="said by you at 3:35 PM">
          <ChatMessageMetaItem>3:35 PM</ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>
  );
}
