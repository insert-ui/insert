import {
  Box,
  Button,
  Heading,
  Icon,
  Menu,
  MenuItem,
  MenuTrigger,
  SidePanel,
  SidePanelBody,
  SidePanelButton,
  SidePanelContainer,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelHeaderActions,
  SidePanelPushContentWrapper,
} from "@insert-ui/react";
import IconDots from "@tabler/icons-react/icons/IconDots";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";
import { useState } from "react";
import { Popover } from "react-aria-components/Popover";

export default function BasicSidePanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("How can I help you?");

  return (
    <SidePanelContainer
      i18nCloseSidePanelTitle="Close assistant"
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <SidePanel label="Assistant">
        <SidePanelHeader>
          <Icon color="colorTextIcon" decorative icon={IconSparkles} size="sizeIcon50" />
          <Heading as="h4" marginBottom="space0" variant="heading30">
            Assistant
          </Heading>
          <SidePanelHeaderActions>
            <MenuTrigger>
              <Button aria-label="More options" size="reset" variant="secondary_icon">
                <Icon decorative icon={IconDots} size="sizeIcon50" />
              </Button>
              <Popover>
                <Menu aria-label="Assistant options">
                  <MenuItem onAction={() => setMessage("Try asking about recent messages.")}>
                    Show a tip
                  </MenuItem>
                  <MenuItem onAction={() => setMessage("How can I help you?")}>
                    Start again
                  </MenuItem>
                </Menu>
              </Popover>
            </MenuTrigger>
          </SidePanelHeaderActions>
        </SidePanelHeader>
        <SidePanelBody>{message}</SidePanelBody>
        <SidePanelFooter variant="chat">
          Check important answers before you use them.
        </SidePanelFooter>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <Box padding="space40">
          <SidePanelButton variant="secondary">Toggle Side Panel</SidePanelButton>
        </Box>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>
  );
}
