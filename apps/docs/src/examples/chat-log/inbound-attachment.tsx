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

export default function InboundAttachmentExample() {
  return (
    <ChatLog aria-label="Inbound attachment">
      <ChatMessage variant="inbound">
        <ChatBubble>
          <ChatAttachment attachmentIcon={<Icon decorative icon={IconDownload} />}>
            <ChatAttachmentLink href="#">receipt.pdf</ChatAttachmentLink>
            <ChatAttachmentDescription>9 MB</ChatAttachmentDescription>
          </ChatAttachment>
        </ChatBubble>
      </ChatMessage>
    </ChatLog>
  );
}
