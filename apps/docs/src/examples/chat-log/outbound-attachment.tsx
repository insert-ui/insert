import {
  ChatAttachment,
  ChatAttachmentDescription,
  ChatAttachmentLink,
  ChatBubble,
  ChatLog,
  ChatMessage,
  Icon,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";

export default function OutboundAttachmentExample() {
  return (
    <ChatLog aria-label="Outbound attachment">
      <ChatMessage variant="outbound">
        <ChatBubble>
          <ChatAttachment attachmentIcon={<Icon decorative icon={IconDownload} />}>
            <ChatAttachmentLink href="#">document-FINAL.doc</ChatAttachmentLink>
            <ChatAttachmentDescription>123 MB</ChatAttachmentDescription>
          </ChatAttachment>
        </ChatBubble>
      </ChatMessage>
    </ChatLog>
  );
}
