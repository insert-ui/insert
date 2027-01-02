import { Badge, Box, Tabs, Tab, TabList, TabPanel, TabPanels } from "@insert-ui/react";

export default function ShowAnInvitationCountExample() {
  return (
    <Box overflowX="auto">
      <Tabs defaultSelectedKey="owl">
        <TabList aria-label="Organization members">
          <Tab id="owl">Owl Inc.</Tab>
          <Tab id="outside">Out of Organization</Tab>
          <Tab id="invitations">
            <Box alignItems="center" as="span" display="flex" gap="space20">
              Invitations{" "}
              <Badge as="span" variant="neutral_counter">
                50
              </Badge>
            </Box>
          </Tab>
        </TabList>
        <TabPanels>
          <TabPanel id="owl">Owl Inc. members</TabPanel>
          <TabPanel id="outside">External members</TabPanel>
          <TabPanel id="invitations">50 pending invitations</TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
}
