import {
  Box,
  Button,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  Paragraph,
} from "@insert-ui/react";
import { useId, useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Modal" });

function Project({
  custom = false,
  focus = false,
  wide = false,
}: {
  custom?: boolean;
  focus?: boolean;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [nested, setNested] = useState(false);
  const title = useId();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  function close() {
    setOpen(false);
  }

  return (
    <Box ref={setContainer}>
      <Button onPress={() => setOpen(true)}>New project</Button>
      {container && (
        <UNSAFE_PortalProvider getContainer={() => container}>
          <Modal
            ariaLabelledby={title}
            borderRadius={custom ? "borderRadius0" : undefined}
            initialFocusRef={focus ? input : undefined}
            isOpen={open}
            onDismiss={close}
            size={wide ? "wide" : "default"}
          >
            <ModalHeader
              backgroundColor={custom ? "colorBackground" : undefined}
              i18nDismissLabel="Close modal"
            >
              <ModalHeading as={custom ? "h3" : "h2"} id={title}>
                Create a project
              </ModalHeading>
            </ModalHeader>
            <ModalBody>
              <Label htmlFor={id}>Project name</Label>
              <Input id={id} ref={input} />
              {wide &&
                Array.from({ length: 20 }, (_, index) => (
                  <Paragraph key={index}>
                    Step {index + 1}. Check the project details before you proceed.
                  </Paragraph>
                ))}
            </ModalBody>
            <ModalFooter>
              {custom && (
                <ModalFooterActions justify="start">
                  <Button onPress={() => setNested(true)} variant="secondary">
                    Back
                  </Button>
                </ModalFooterActions>
              )}
              <ModalFooterActions>
                <Button onPress={close} variant="secondary">
                  Cancel
                </Button>
                <Button onPress={close}>Create</Button>
              </ModalFooterActions>
            </ModalFooter>
            <Modal aria-label="Previous step" isOpen={nested} onDismiss={() => setNested(false)}>
              <ModalHeader i18nDismissLabel="Close previous step">
                <ModalHeading>Previous step</ModalHeading>
              </ModalHeader>
              <ModalBody>Choose a project type.</ModalBody>
            </Modal>
          </Modal>
        </UNSAFE_PortalProvider>
      )}
    </Box>
  );
}

export const Default = meta.story({ render: () => <Project /> });

export const Wide = meta.story({ render: () => <Project wide /> });

export const InitialFocus = meta.story({ render: () => <Project focus /> });

export const Customization = meta.story({ render: () => <Project custom /> });
