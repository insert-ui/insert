import { Popover } from "react-aria-components/Popover";
import type { Selection } from "react-aria-components";
import { Box, Button, Icon, Menu, MenuItem, MenuSeparator, MenuTrigger } from "@insert-ui/react";
import IconBold from "@tabler/icons-react/icons/IconBold";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconItalic from "@tabler/icons-react/icons/IconItalic";
import IconStrikethrough from "@tabler/icons-react/icons/IconStrikethrough";
import IconUnderline from "@tabler/icons-react/icons/IconUnderline";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const [keys, setKeys] = useState<Selection>(new Set());
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button variant="secondary">
            Text formatting <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu
              aria-label="Text formatting"
              onSelectionChange={setKeys}
              selectedKeys={keys}
              selectionMode="multiple"
            >
              <MenuItem id="bold" textValue="Bold">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconBold} />
                  Bold
                </Box>
              </MenuItem>
              <MenuItem id="underline" textValue="Underlined">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconUnderline} />
                  Underlined
                </Box>
              </MenuItem>
              <MenuItem id="italic" textValue="Italic">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconItalic} />
                  Italic
                </Box>
              </MenuItem>
              <MenuSeparator />
              <MenuItem id="strikethrough" textValue="Strike">
                <Box alignItems="center" as="span" columnGap="space30" display="flex">
                  <Icon decorative icon={IconStrikethrough} />
                  Strike
                </Box>
              </MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
