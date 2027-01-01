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

export default function HorizontalTabsExample() {
  return (
    <Tabs defaultSelectedKey="iot">
      <TabList aria-label="Horizontal product tabs">
        <Tab id="communications">Programmable communications</Tab>
        <Tab id="network" isDisabled>
          Super network
        </Tab>
        <Tab id="iot">Internet of things</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="communications">
          <Heading as="h4" variant="heading30">
            Programmable communications
          </Heading>
          <Stack gap="space60" orientation="vertical">
            <Card>
              <Heading as="h5" variant="heading50">
                Messaging
              </Heading>
              <Paragraph>Send and receive text messages from your app.</Paragraph>
            </Card>
            <Card>
              <Heading as="h5" variant="heading50">
                Voice
              </Heading>
              <Paragraph>Make, receive, and control calls using code.</Paragraph>
            </Card>
          </Stack>
        </TabPanel>
        <TabPanel id="network">
          <Heading as="h4" variant="heading30">
            Super network
          </Heading>
          <Stack gap="space60" orientation="vertical">
            <Card>
              <Heading as="h5" variant="heading50">
                Phone numbers
              </Heading>
              <Paragraph>
                Choose from local or global numbers, Short Codes, Alphanumeric Sender IDs, etc.
              </Paragraph>
            </Card>
            <Card>
              <Heading as="h5" variant="heading50">
                Interconnect
              </Heading>
              <Paragraph>Enable network-level security to protect communications.</Paragraph>
            </Card>
          </Stack>
        </TabPanel>
        <TabPanel id="iot">
          <Heading as="h4" variant="heading30">
            Internet of things
          </Heading>
          <Card>
            <Heading as="h5" variant="heading50">
              Internet of things
            </Heading>
            <Paragraph>Connect IoT devices to global cellular networks.</Paragraph>
          </Card>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
}
