import { Popover } from "react-aria-components/Popover";
import {
  Box,
  Button,
  Icon,
  Menu,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  SubmenuTrigger,
} from "@insert-ui/react";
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
            Code <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Code">
              <MenuItem>About Visual Studio Code</MenuItem>
              <MenuItem>Check for Updates…</MenuItem>
              <MenuSeparator />
              <SubmenuTrigger>
                <MenuItem>Preferences</MenuItem>
                <Popover>
                  <Menu aria-label="Preferences">
                    <MenuItem>Settings</MenuItem>
                    <MenuItem isDisabled>Extensions</MenuItem>
                    <MenuSeparator />
                    <MenuItem>Keyboard shortcuts</MenuItem>
                  </Menu>
                </Popover>
              </SubmenuTrigger>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
