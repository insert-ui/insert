import { Popover } from "react-aria-components/Popover";
import { Box, Button, Icon, Menu, MenuItem, MenuSeparator, MenuTrigger } from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button variant="primary">
            Preferences <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Preferences">
              <MenuItem>Settings</MenuItem>
              <MenuItem isDisabled>Extensions</MenuItem>
              <MenuSeparator />
              <MenuItem>Keyboard shortcuts</MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
