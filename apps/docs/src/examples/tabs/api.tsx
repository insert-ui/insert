import { Tabs, Tab, TabList, TabPanels, TabPanel } from "@insert-ui/react";

export default function ApiExample() {
  return (
    <Tabs defaultSelectedKey="three">
      <TabList aria-label="My tabs">
        <Tab id="one">Tab 1</Tab>
        <Tab id="two" isDisabled>
          Tab 2
        </Tab>
        <Tab id="three">Tab 3</Tab>
      </TabList>
      <TabPanels paddingTop="space20">
        <TabPanel id="one">Tab 1</TabPanel>
        <TabPanel id="two">Tab 2</TabPanel>
        <TabPanel id="three">Tab 3</TabPanel>
      </TabPanels>
    </Tabs>
  );
}
