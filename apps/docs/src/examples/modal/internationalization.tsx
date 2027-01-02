import {
  Box,
  Button,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  Option,
  Paragraph,
  Select,
} from "@insert-ui/react";
import { useId, useState, useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function ModalTrigger() {
  const container = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);
  const modalHeadingID = useId();

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Button onPress={handleOpen} variant="primary">
          Abrir modal
        </Button>
        <Modal
          ariaLabelledby={modalHeadingID}
          isOpen={isOpen}
          lang="es"
          onDismiss={handleClose}
          size="default"
        >
          <ModalHeader i18nDismissLabel="Cerrar modal">
            <ModalHeading as="h3" id={modalHeadingID}>
              Escoja una autora
            </ModalHeading>
          </ModalHeader>
          <ModalBody>
            <Paragraph>
              “Vivir en las fronteras y en los márgenes, mantener intacta la identidad múltiple y la
              integridad, es como tratar de nadar en un nuevo elemento, un elemento ‘extranjero’” —
              Gloria E. Anzaldúa
            </Paragraph>

            <Label htmlFor={modalHeadingID + "-author"}>Escoja una autora</Label>
            <Select id={modalHeadingID + "-author"}>
              <Option value="allende">Isabel Allende</Option>
              <Option value="cisneros">Sandra Cisneros</Option>
              <Option value="santiago">Esmeralda Santiago</Option>
              <Option value="anzaldúa">Gloria E. Anzaldúa</Option>
            </Select>
          </ModalBody>
          <ModalFooter>
            <ModalFooterActions>
              <Button onPress={handleClose} variant="secondary">
                Cancelar
              </Button>
              <Button onPress={handleClose} variant="primary">
                Confirmar
              </Button>
            </ModalFooterActions>
          </ModalFooter>
        </Modal>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
