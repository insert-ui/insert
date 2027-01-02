import { Box, Icon, SidebarBody, SidebarNavigation, SidebarNavigationItem } from "@insert-ui/react";
import IconChartBar from "@tabler/icons-react/icons/IconChartBar";
import IconClipboardList from "@tabler/icons-react/icons/IconClipboardList";
import IconListNumbers from "@tabler/icons-react/icons/IconListNumbers";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconUserCog from "@tabler/icons-react/icons/IconUserCog";
import IconUsers from "@tabler/icons-react/icons/IconUsers";

export default function Example() {
  return (
    <Box backgroundColor="colorBackgroundInverse">
      <SidebarBody>
        <SidebarNavigation aria-label="main">
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconUserCog} />}
            selected
          >
            Admin
          </SidebarNavigationItem>
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconClipboardList} />}
          >
            Agent dashboard
          </SidebarNavigationItem>
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconUsers} />}
          >
            Teams view
          </SidebarNavigationItem>
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconListNumbers} />}
          >
            Queue stats
          </SidebarNavigationItem>
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconShieldCheck} />}
          >
            Privacy
          </SidebarNavigationItem>
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconChartBar} />}
          >
            Insights
          </SidebarNavigationItem>
        </SidebarNavigation>
      </SidebarBody>
    </Box>
  );
}
