import { useState } from "react";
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
  Box,
  Button,
} from "@insert-ui/react";

export default function UsingStateHooksExample() {
  const [product, setProduct] = useState<string | number>("communications");

  return (
    <Tabs onSelectionChange={setProduct} selectedKey={product}>
      <TabList aria-label="State hook tabs">
        <Tab id="communications">Programmable communications</Tab>
        <Tab id="iot">Internet of things</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="communications">
          <Box marginBottom="space50">
            <Button onPress={() => setProduct("iot")} variant="primary">
              Go to internet of things tab
            </Button>
          </Box>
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
        <TabPanel id="iot">
          <Box marginBottom="space50">
            <Button onPress={() => setProduct("communications")} variant="primary">
              Go back to programmable communications tab
            </Button>
          </Box>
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
