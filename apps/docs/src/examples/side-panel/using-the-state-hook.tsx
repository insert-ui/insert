import {
  Heading,
  Separator,
  SidePanel,
  SidePanelBody,
  SidePanelButton,
  SidePanelContainer,
  SidePanelHeader,
  SidePanelPushContentWrapper,
  useSidePanelState,
} from "@insert-ui/react";

export default function UsingTheStateHook() {
  const panel = useSidePanelState();

  return (
    <SidePanelContainer {...panel} i18nCloseSidePanelTitle="Close assistant">
      <SidePanelPushContentWrapper>
        <SidePanelButton variant="primary">Toggle assistant</SidePanelButton>
      </SidePanelPushContentWrapper>
      <SidePanel label="Assistant">
        <SidePanelHeader>
          <Heading as="h4" marginBottom="space0" variant="heading30">
            Assistant
          </Heading>
        </SidePanelHeader>
        <Separator marginY="space0" orientation="horizontal" />
        <SidePanelBody>What would you like to know?</SidePanelBody>
      </SidePanel>
    </SidePanelContainer>
  );
}
