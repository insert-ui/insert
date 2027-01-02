import { DialogTrigger } from "react-aria-components/Dialog";
import {
  Box,
  Button,
  SideModal,
  SideModalBody,
  SideModalFooter,
  SideModalFooterActions,
  SideModalHeader,
  SideModalHeading,
} from "@insert-ui/react";
import { useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

function ThemedPortal({ children }: { children: ReactNode }) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <Box ref={setContainer}>
      {container && (
        <UNSAFE_PortalProvider getContainer={() => container}>{children}</UNSAFE_PortalProvider>
      )}
    </Box>
  );
}

const meta = preview.meta({
  decorators: [
    (Story) => (
      <ThemedPortal>
        <Story />
      </ThemedPortal>
    ),
  ],
  title: "Side Modal",
});

export const Default = meta.story({
  render: () => (
    <DialogTrigger defaultOpen>
      <Button>Open live chat</Button>
      <SideModal aria-label="Live chat">
        <SideModalHeader i18nDismissLabel="Close live chat">
          <SideModalHeading>Live chat</SideModalHeading>
        </SideModalHeader>
        <SideModalBody>How can we help you?</SideModalBody>
        <SideModalFooter>
          <SideModalFooterActions>
            <Button>Reply</Button>
            <Button variant="secondary">Attach a file</Button>
          </SideModalFooterActions>
        </SideModalFooter>
      </SideModal>
    </DialogTrigger>
  ),
});

function Conversation() {
  const [isOpen, setOpen] = useState(false);

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={setOpen}>
      <Button variant="secondary">View conversation</Button>
      <SideModal
        aria-label="Conversation"
        backgroundColor="colorBackgroundBody"
        isKeyboardDismissDisabled
        width="size60"
      >
        <SideModalHeader i18nDismissLabel="Close conversation">
          <SideModalHeading as="h3">Conversation</SideModalHeading>
        </SideModalHeader>
        <SideModalBody>
          {Array.from({ length: 50 }, (_, index) => (
            <Box as="p" key={index}>
              Message {index + 1}
            </Box>
          ))}
        </SideModalBody>
        <SideModalFooter>
          <SideModalFooterActions justifyContent="flex-end">
            <Button slot="close">Done</Button>
          </SideModalFooterActions>
        </SideModalFooter>
      </SideModal>
    </DialogTrigger>
  );
}

export const Customization = meta.story({ render: () => <Conversation /> });

export const RightToLeft = meta.story({
  render: () => (
    <DialogTrigger defaultOpen>
      <Button>فتح المحادثة</Button>
      <SideModal aria-label="المحادثة" dir="rtl" lang="ar">
        <SideModalHeader i18nDismissLabel="إغلاق">
          <SideModalHeading>المحادثة</SideModalHeading>
        </SideModalHeader>
        <SideModalBody>كيف يمكننا مساعدتك؟</SideModalBody>
        <SideModalFooter>
          <SideModalFooterActions justifyContent="space-between">
            <Button>إرسال</Button>
            <Button variant="secondary">إرفاق ملف</Button>
          </SideModalFooterActions>
        </SideModalFooter>
      </SideModal>
    </DialogTrigger>
  ),
});
