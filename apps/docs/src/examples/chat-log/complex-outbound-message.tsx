import {
  ChatAttachment,
  ChatAttachmentDescription,
  ChatAttachmentLink,
  ChatBubble,
  ChatLog,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
  Icon,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";

export default function ComplexOutboundMessageExample() {
  return (
    <ChatLog aria-label="Complex outbound message">
      <ChatMessage variant="outbound">
        <ChatBubble>Here is the document:</ChatBubble>
        <ChatBubble>
          <ChatAttachment attachmentIcon={<Icon decorative icon={IconDownload} />}>
            <ChatAttachmentLink href="#">document-FINAL.doc</ChatAttachmentLink>
            <ChatAttachmentDescription>123 MB</ChatAttachmentDescription>
          </ChatAttachment>
        </ChatBubble>
        <ChatMessageMeta aria-label="said by you at 11:27 AM">
          <ChatMessageMetaItem>11:27 AM</ChatMessageMetaItem>
        </ChatMessageMeta>
        <ChatMessageMeta aria-label="(read)">
          <ChatMessageMetaItem>Read</ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>
  );
}
