import {
  Box,
  Button,
  SideModal,
  SideModalBody,
  SideModalButton,
  SideModalContainer,
  SideModalFooter,
  SideModalFooterActions,
  SideModalHeader,
  SideModalHeading,
  useSideModalState,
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
    <SideModalContainer defaultOpen>
      <SideModalButton>Open live chat</SideModalButton>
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
    </SideModalContainer>
  ),
});

function Conversation() {
  const state = useSideModalState();

  return (
    <SideModalContainer state={state}>
      <SideModalButton variant="secondary">View conversation</SideModalButton>
      <SideModal
        aria-label="Conversation"
        backgroundColor="colorBackgroundBody"
        hideOnEsc={false}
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
            <Button onPress={state.close}>Done</Button>
          </SideModalFooterActions>
        </SideModalFooter>
      </SideModal>
    </SideModalContainer>
  );
}

export const Customization = meta.story({ render: () => <Conversation /> });

export const RightToLeft = meta.story({
  render: () => (
    <SideModalContainer defaultOpen>
      <SideModalButton>فتح المحادثة</SideModalButton>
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
    </SideModalContainer>
  ),
});
