import { Box, Button, ButtonGroup, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import IconEdit from "@tabler/icons-react/icons/IconEdit";
import IconTrash from "@tabler/icons-react/icons/IconTrash";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Menu, MenuItem, MenuTrigger } from "react-aria-components/Menu";
import { Popover } from "react-aria-components/Popover";

export default function FileActions() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Box overflowX="auto" padding="space30">
          <ButtonGroup aria-label="File actions" attached>
            <Button variant="secondary">
              <Icon decorative icon={IconPlus} />
              Add
            </Button>
            <Button variant="secondary">
              <Icon decorative icon={IconEdit} />
              Edit
            </Button>
            <Button variant="destructive_secondary">
              <Icon decorative icon={IconTrash} />
              Delete
            </Button>
            <MenuTrigger>
              <Button aria-label="Additional actions" variant="secondary">
                <Icon decorative icon={IconChevronDown} />
              </Button>
              <Popover>
                <Box
                  backgroundColor="colorBackgroundBody"
                  boxShadow="shadowBorder"
                  color="colorText"
                  padding="space20"
                >
                  <Menu aria-label="Additional actions">
                    {["Export", "Share", "Duplicate"].map((action) => (
                      <MenuItem key={action} textValue={action}>
                        {({ isFocused }) => (
                          <Box
                            backgroundColor={
                              isFocused ? "colorBackgroundStrong" : "colorBackgroundBody"
                            }
                            padding="space30"
                          >
                            {action}
                          </Box>
                        )}
                      </MenuItem>
                    ))}
                  </Menu>
                </Box>
              </Popover>
            </MenuTrigger>
          </ButtonGroup>
        </Box>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
