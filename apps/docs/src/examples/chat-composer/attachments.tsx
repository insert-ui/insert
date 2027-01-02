import IconDownload from "@tabler/icons-react/icons/IconDownload";
import { useState } from "react";
import {
  Button,
  ChatComposer,
  ChatComposerContainer,
  ChatComposerActionGroup,
  Icon,
  ChatComposerAttachmentGroup,
  ChatComposerAttachmentCard,
  ChatComposerAttachmentLink,
  ChatComposerAttachmentDescription,
} from "@insert-ui/react";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import IconSend from "@tabler/icons-react/icons/IconSend";

export default function Example() {
  const [files, setFiles] = useState([1, 2, 3, 4, 5, 6]);

  return (
    <ChatComposerContainer>
      <ChatComposer
        ariaLabel="Message with attachments"
        config={{
          namespace: "customer-chat",
          onError(error) {
            throw error;
          },
        }}
        initialValue="This is my initial value"
      />
      <ChatComposerActionGroup aria-label="Message actions">
        <Button aria-label="Attach files to the message" size="icon" variant="secondary_icon">
          <Icon decorative icon={IconPaperclip} />
        </Button>
        <Button aria-label="Send" size="icon" variant="primary_icon">
          <Icon decorative icon={IconSend} />
        </Button>
      </ChatComposerActionGroup>
      <ChatComposerAttachmentGroup aria-label="Attachments" columns={[1, 1, 2, 3]}>
        {files.map((id) => (
          <ChatComposerAttachmentCard
            attachmentIcon={<Icon decorative icon={IconDownload} />}
            i18nDismissLabel={"Remove attachment " + id}
            key={id}
            onDismiss={() => setFiles(files.filter((file) => file !== id))}
          >
            <ChatComposerAttachmentLink href="#">Document-FINAL.doc</ChatComposerAttachmentLink>
            <ChatComposerAttachmentDescription>123 MB</ChatComposerAttachmentDescription>
          </ChatComposerAttachmentCard>
        ))}
      </ChatComposerAttachmentGroup>
    </ChatComposerContainer>
  );
}
