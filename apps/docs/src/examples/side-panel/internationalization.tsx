import {
  Heading,
  SidePanel,
  SidePanelBody,
  SidePanelButton,
  SidePanelContainer,
  SidePanelHeader,
  SidePanelPushContentWrapper,
} from "@insert-ui/react";
import { useState } from "react";

export default function Internationalization() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SidePanelContainer
      i18nCloseSidePanelTitle="Cerrar panel lateral"
      isOpen={isOpen}
      lang="es"
      setIsOpen={setIsOpen}
    >
      <SidePanel label="Panel lateral">
        <SidePanelHeader>
          <Heading as="h4" marginBottom="space0" variant="heading30">
            Título
          </Heading>
        </SidePanelHeader>
        <SidePanelBody>Contenido del panel lateral.</SidePanelBody>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <SidePanelButton variant="primary">Probar panel lateral</SidePanelButton>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>
  );
}
