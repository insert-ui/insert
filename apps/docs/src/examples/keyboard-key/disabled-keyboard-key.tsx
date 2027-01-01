import { Box, Button, Icon, KeyboardKey, KeyboardKeyGroup } from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Menu, MenuItem, MenuTrigger } from "react-aria-components/Menu";
import { Popover } from "react-aria-components/Popover";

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
            <Box
              backgroundColor="colorBackgroundBody"
              boxShadow="shadowBorder"
              color="colorText"
              padding="space20"
            >
              <Menu aria-label="Actions">
                {actions.map(({ disabled, key, name }) => (
                  <MenuItem
                    aria-keyshortcuts={`Meta+${key}`}
                    isDisabled={disabled}
                    key={name}
                    textValue={name}
                  >
                    {({ isFocused }) => (
                      <Box
                        alignItems="center"
                        backgroundColor={
                          isFocused ? "colorBackgroundStrong" : "colorBackgroundBody"
                        }
                        color={disabled ? "colorTextWeak" : "colorText"}
                        display="flex"
                        gap="space60"
                        justifyContent="space-between"
                        padding="space30"
                      >
                        {name}
                        <KeyboardKeyGroup disabled={disabled}>
                          <KeyboardKey>Cmd</KeyboardKey>
                          <KeyboardKey>{key}</KeyboardKey>
                        </KeyboardKeyGroup>
                      </Box>
                    )}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
