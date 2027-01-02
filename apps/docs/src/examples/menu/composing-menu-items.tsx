import { Popover } from "react-aria-components/Popover";
import {
  Box,
  Button,
  Icon,
  MediaBody,
  MediaFigure,
  MediaObject,
  Menu,
  MenuItem,
  MenuTrigger,
  Text,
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
            Menu item content <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Menu item content">
              <MenuItem>Default item</MenuItem>
              <MenuItem variant="destructive">Destructive item</MenuItem>
              <MenuItem textValue="With left icon">
                <MediaObject verticalAlign="center">
                  <MediaFigure spacing="space20">
                    <Icon decorative={false} icon={IconPaperclip} title="information" />
                  </MediaFigure>
                  <MediaBody>With left icon</MediaBody>
                </MediaObject>
              </MenuItem>
              <MenuItem textValue="With right icon">
                <MediaObject verticalAlign="center">
                  <MediaBody>With right icon</MediaBody>
                  <MediaFigure align="end" spacing="space20">
                    <Icon decorative={false} icon={IconPaperclip} title="information" />
                  </MediaFigure>
                </MediaObject>
              </MenuItem>
              <MenuItem textValue="With two icons">
                <MediaObject verticalAlign="center">
                  <MediaFigure spacing="space20">
                    <Icon decorative={false} icon={IconPaperclip} title="information" />
                  </MediaFigure>
                  <MediaBody>With two icons</MediaBody>
                  <MediaFigure align="end" spacing="space20">
                    <Icon decorative={false} icon={IconPaperclip} title="information" />
                  </MediaFigure>
                </MediaObject>
              </MenuItem>
              <MenuItem textValue="Keyboard shortcut?">
                <MediaObject verticalAlign="center">
                  <MediaFigure spacing="space20">
                    <Icon decorative={false} icon={IconPaperclip} title="information" />
                  </MediaFigure>
                  <MediaBody>Keyboard shortcut?</MediaBody>
                  <MediaFigure align="end" spacing="space20">
                    <Text as="span" color="colorTextWeak" fontSize="fontSize20">
                      ⌘+s
                    </Text>
                  </MediaFigure>
                </MediaObject>
              </MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
