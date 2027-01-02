import { Popover } from "react-aria-components/Popover";
import {
  Box,
  Button,
  Icon,
  Menu,
  MenuHeader,
  MenuItem,
  MenuSection,
  MenuSeparator,
  MenuTrigger,
} from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button variant="primary">
            Cool places <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Cool places">
              <MenuSection>
                <MenuHeader>
                  <Icon decorative icon={IconPaperclip} />
                  Social media
                </MenuHeader>
                <MenuItem>Twitter</MenuItem>
                <MenuItem>Myspace</MenuItem>
                <MenuItem>Dribbble</MenuItem>
              </MenuSection>
              <MenuSeparator />
              <MenuSection>
                <MenuHeader>Search engines</MenuHeader>
                <MenuItem>Ecosia</MenuItem>
                <MenuItem>DuckDuckGo</MenuItem>
              </MenuSection>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
