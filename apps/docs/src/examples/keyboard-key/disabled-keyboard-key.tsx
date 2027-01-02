import { Popover } from "react-aria-components/Popover";
import {
  Box,
  Button,
  Icon,
  KeyboardKey,
  KeyboardKeyGroup,
  Menu,
  MenuItem,
  MenuTrigger,
} from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

const actions = [
  { key: "X", name: "Cut" },
  { key: "V", name: "Paste" },
  { disabled: true, key: "S", name: "Save" },
];

export default function EditMenu() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button variant="secondary">
            Edit <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Actions">
              {actions.map(({ disabled, key, name }) => (
                <MenuItem
                  aria-keyshortcuts={`Meta+${key}`}
                  isDisabled={disabled}
                  key={name}
                  textValue={name}
                >
                  {name}
                  <KeyboardKeyGroup disabled={disabled}>
                    <KeyboardKey>Cmd</KeyboardKey>
                    <KeyboardKey>{key}</KeyboardKey>
                  </KeyboardKeyGroup>
                </MenuItem>
              ))}
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
