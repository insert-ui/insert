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

export default function FullWidthTabsExample() {
  return (
    <Tabs defaultSelectedKey="security" variant="full_width">
      <TabList aria-label="Full width product tabs">
        <Tab id="solutions">Solutions</Tab>
        <Tab id="security">Account security</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="solutions">
          <Heading as="h4" variant="heading30">
            Solutions
          </Heading>
          <Stack gap="space60" orientation="vertical">
            <Card>
              <Heading as="h5" variant="heading50">
                Flex
              </Heading>
              <Paragraph>Build with the world’s most flexible cloud contact center.</Paragraph>
            </Card>
            <Card>
              <Heading as="h5" variant="heading50">
                Task Router
              </Heading>
              <Paragraph>
                Add intelligent task routing to assign tasks in your call center.
              </Paragraph>
            </Card>
          </Stack>
        </TabPanel>
        <TabPanel id="security">
          <Heading as="h4" variant="heading30">
            Account security
          </Heading>
          <Card>
            <Heading as="h5" variant="heading50">
              Verify
            </Heading>
            <Paragraph>Verify your users with SMS, Voice, and email.</Paragraph>
          </Card>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
}
