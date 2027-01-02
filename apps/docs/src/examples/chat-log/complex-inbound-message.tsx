import {
  Avatar,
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

export default function ComplexInboundMessageExample() {
  return (
    <ChatLog aria-label="Complex inbound message">
      <ChatMessage variant="inbound">
        <ChatBubble>I have a copy of the receipt, can you print it?</ChatBubble>
        <ChatBubble>
          <ChatAttachment attachmentIcon={<Icon decorative icon={IconDownload} />}>
            <ChatAttachmentLink href="#">receipt.pdf</ChatAttachmentLink>
            <ChatAttachmentDescription>9 MB</ChatAttachmentDescription>
          </ChatAttachment>
        </ChatBubble>
        <ChatMessageMeta aria-label="said by Gibby Radki at 11:27 AM">
          <ChatMessageMetaItem>
            <Avatar aria-hidden="true" name="Gibby Radki" size="sizeIcon20" />
            Gibby Radki ・ 11:27 AM
          </ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>
  );
}
