import {
  Box,
  Icon,
  SidebarHeader,
  SidebarHeaderIconButton,
  SidebarHeaderLabel,
} from "@insert-ui/react";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";

export default function Example() {
  return (
    <Box backgroundColor="colorBackgroundInverse">
      <SidebarHeader>
        <SidebarHeaderIconButton as="a" href="https://www.twilio.com/flex">
          <Icon icon={IconHeadset} title="Go to Flex homepage" />
        </SidebarHeaderIconButton>
        <SidebarHeaderLabel>Twilio Console</SidebarHeaderLabel>
      </SidebarHeader>
    </Box>
  );
}
