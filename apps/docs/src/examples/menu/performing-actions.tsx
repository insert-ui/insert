import { Popover } from "react-aria-components/Popover";
import { Box, Button, Icon, Menu, MenuItem, MenuTrigger } from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button variant="secondary">
            Actions <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Actions">
              <MenuItem onAction={() => window.alert("Action performed")}>Perform Action</MenuItem>
              <MenuItem href="https://paste.twilio.design">Go to new page</MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
