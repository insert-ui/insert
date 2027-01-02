import {
  Box,
  Button,
  ChatComposer,
  ChatComposerActionGroup,
  ChatComposerActionRow,
  ChatComposerAttachmentCard,
  ChatComposerAttachmentDescription,
  ChatComposerAttachmentGroup,
  ChatComposerAttachmentLink,
  ChatComposerContainer,
  Icon,
  Stack,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import IconSend from "@tabler/icons-react/icons/IconSend";
import { useRef, useState } from "react";
import { $createParagraphNode, $createTextNode, $getRoot, type LexicalEditor } from "lexical";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Chat Composer" });

const config = {
  namespace: "customer-chat",
  onError(error: Error) {
    throw error;
  },
};

export const Standalone = meta.story({
  render: () => (
    <Stack gap="space50" orientation="vertical">
      <ChatComposer ariaLabel="Reply" config={config} placeholder="Chat text" />
      <ChatComposer aria-label="Read only" config={config} disabled initialValue="Unavailable" />
      <ChatComposer
        aria-label="No automatic links"
        autoLink={false}
        config={config}
        fontSize="fontSize40"
        initialValue="https://example.com"
        lineHeight="lineHeight40"
      />
      <ChatComposer
        aria-label="Rich text"
        config={{
          ...config,
          editorState() {
            for (let i = 0; i < 10; i++) {
              $getRoot().append(
                $createParagraphNode().append(
                  $createTextNode("Hello ").toggleFormat("bold"),
                  $createTextNode("world!").toggleFormat("italic"),
                ),
              );
            }
          },
        }}
        maxHeight="size10"
      />
    </Stack>
  ),
});

function Draft({ contained = false, disabled = false, rtl = false }) {
  const [files, setFiles] = useState(["Document-FINAL.doc", "Report.pdf"]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState("");
  const editor = useRef<LexicalEditor>(null);

  return (
    <Box dir={rtl ? "rtl" : "ltr"}>
      <ChatComposerContainer variant={contained ? "contained" : "default"}>
        <ChatComposer
          aria-label="Message"
          config={config}
          disabled={disabled}
          editorInstanceRef={editor}
          onChange={(state) => setMessage(state.read(() => $getRoot().getTextContent()))}
          placeholder="Write a message"
        />
        <ChatComposerActionGroup aria-label="Message actions">
          <Button
            aria-label="Send"
            disabled={disabled}
            onPress={() => {
              if (message) {
                setSent(message);
                editor.current?.update(() => {
                  $getRoot().clear().append($createParagraphNode());
                });
              }
            }}
            size="icon"
            variant="primary_icon"
          >
            <Icon decorative icon={IconSend} />
          </Button>
        </ChatComposerActionGroup>
        <ChatComposerActionRow aria-label="File actions">
          <Button
            disabled={disabled || files.includes("Photo.jpg")}
            onPress={() => setFiles([...files, "Photo.jpg"])}
            size="small"
            variant="secondary"
          >
            Attach photo
          </Button>
        </ChatComposerActionRow>
        <ChatComposerAttachmentGroup aria-label="Files" columns={[1, 2, 3]}>
          {files.map((file) => (
            <ChatComposerAttachmentCard
              attachmentIcon={<Icon decorative icon={IconDownload} />}
              i18nDismissLabel={"Remove " + file}
              key={file}
              onDismiss={() => setFiles(files.filter((name) => name !== file))}
            >
              <ChatComposerAttachmentLink href="#">{file}</ChatComposerAttachmentLink>
              <ChatComposerAttachmentDescription>123 MB</ChatComposerAttachmentDescription>
            </ChatComposerAttachmentCard>
          ))}
        </ChatComposerAttachmentGroup>
      </ChatComposerContainer>
      <Box role="status">{sent}</Box>
    </Box>
  );
}

export const Default = meta.story({ render: () => <Draft /> });

export const Contained = meta.story({ render: () => <Draft contained /> });

export const Disabled = meta.story({ render: () => <Draft contained disabled /> });

export const RightToLeft = meta.story({ render: () => <Draft rtl /> });

export const Customization = meta.story({
  render: () => (
    <ChatComposerContainer
      backgroundColor="colorBackgroundBody"
      padding="space40"
      variant="contained"
    >
      <ChatComposer
        aria-label="Long placeholder"
        config={config}
        fontSize={["fontSize30", "fontSize40"]}
        placeholder="Type your question here. Include the steps you took and the error message that appeared so we can help you."
      />
      <ChatComposerAttachmentGroup aria-label="Attachments" columns={1}>
        <ChatComposerAttachmentCard element="PREVIEW">
          <ChatComposerAttachmentLink href="#">Error message.png</ChatComposerAttachmentLink>
          <ChatComposerAttachmentDescription>25 KB</ChatComposerAttachmentDescription>
        </ChatComposerAttachmentCard>
      </ChatComposerAttachmentGroup>
    </ChatComposerContainer>
  ),
});
