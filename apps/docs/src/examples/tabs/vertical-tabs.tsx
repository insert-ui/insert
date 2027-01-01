import {
  Tabs,
  Tab,
  TabList,
  TabPanels,
  TabPanel,
  Heading,
  Paragraph,
  Card,
  Stack,
} from "@insert-ui/react";

export default function VerticalTabsExample() {
  return (
    <Tabs defaultSelectedKey="tools" orientation="vertical">
      <TabList aria-label="Vertical product tabs">
        <Tab id="tools" paddingX={["space20", "space50"]}>
          Developer tools
        </Tab>
        <Tab id="marketplace" paddingX={["space20", "space50"]}>
          Marketplace
        </Tab>
        <Tab id="solutions" paddingX={["space20", "space50"]}>
          Solutions
        </Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="tools">
          <Heading as="h4" variant="heading30">
            Developer tools
          </Heading>
          <Stack gap="space60" orientation="vertical">
            <Card padding={["space30", "space100"]}>
              <Heading as="h5" variant="heading50">
                Studio
              </Heading>
              <Paragraph>
                Use a visual communications workflow builder for IVRs, reminders, etc.
              </Paragraph>
            </Card>
            <Card padding={["space30", "space100"]}>
              <Heading as="h5" variant="heading50">
                Functions
              </Heading>
              <Paragraph>Create serverless functions for custom logic and integrations.</Paragraph>
            </Card>
          </Stack>
        </TabPanel>
        <TabPanel id="marketplace">
          <Heading as="h4" variant="heading30">
            Marketplace
          </Heading>
          <Stack gap="space60" orientation="vertical">
            <Card padding={["space30", "space100"]}>
              <Heading as="h5" variant="heading50">
                Add-ons
              </Heading>
              <Paragraph>Choose add-ons to expand the functionality of your app.</Paragraph>
            </Card>
            <Card padding={["space30", "space100"]}>
              <Heading as="h5" variant="heading50">
                Channels
              </Heading>
              <Paragraph>Add Facebook Messenger channel.</Paragraph>
            </Card>
          </Stack>
        </TabPanel>
        <TabPanel id="solutions">
          <Heading as="h4" variant="heading30">
            Solutions
          </Heading>
          <Card padding={["space30", "space100"]}>
            <Heading as="h5" variant="heading50">
              Flex
            </Heading>
            <Paragraph>Build with the world’s most flexible cloud contact center.</Paragraph>
          </Card>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
}
