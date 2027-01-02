import {
  Box,
  Button,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  type TabsProps,
} from "@insert-ui/react";
import { useState } from "react";
import { I18nProvider } from "react-aria-components/I18nProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Tabs" });

function Products({
  disabledKeys,
  isDisabled,
  keyboardActivation,
  orientation,
  shouldFocusWrap,
  variant,
}: Pick<
  TabsProps,
  | "disabledKeys"
  | "isDisabled"
  | "variant"
  | "orientation"
  | "keyboardActivation"
  | "shouldFocusWrap"
>) {
  const inverse = variant?.startsWith("inverse");

  return (
    <Box
      backgroundColor={inverse ? "colorBackgroundInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      padding="space40"
    >
      <Tabs
        defaultSelectedKey="verify"
        disabledKeys={disabledKeys}
        isDisabled={isDisabled}
        keyboardActivation={keyboardActivation}
        orientation={orientation}
        shouldFocusWrap={shouldFocusWrap}
        variant={variant}
      >
        <TabList aria-label="Products">
          <Tab id="messaging">Messaging</Tab>
          <Tab id="voice" isDisabled>
            Voice
          </Tab>
          <Tab id="verify">Verify</Tab>
        </TabList>
        <TabPanels>
          <TabPanel id="messaging">Send and receive text messages.</TabPanel>
          <TabPanel id="voice">Make and receive calls.</TabPanel>
          <TabPanel id="verify">Verify a phone number.</TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
}

export const Horizontal = meta.story({ render: () => <Products /> });

export const Disabled = meta.story({ render: () => <Products isDisabled /> });

export const DisabledKeys = meta.story({ render: () => <Products disabledKeys={["messaging"]} /> });

export const Vertical = meta.story({ render: () => <Products orientation="vertical" /> });

export const Fitted = meta.story({ render: () => <Products variant="fitted" /> });

export const FullWidth = meta.story({ render: () => <Products variant="full_width" /> });

export const Inverse = meta.story({ render: () => <Products variant="inverse" /> });

export const InverseVertical = meta.story({
  render: () => <Products orientation="vertical" variant="inverse" />,
});

export const InverseFitted = meta.story({ render: () => <Products variant="inverse_fitted" /> });

export const InverseFullWidth = meta.story({
  render: () => <Products variant="inverse_full_width" />,
});

export const Manual = meta.story({
  render: () => <Products keyboardActivation="manual" shouldFocusWrap={false} />,
});

export const RightToLeft = meta.story({
  render: () => (
    <I18nProvider locale="ar">
      <Box dir="rtl">
        <Products />
      </Box>
    </I18nProvider>
  ),
});

function Code() {
  const [language, setLanguage] = useState<string | number>("python");

  return (
    <Box maxWidth="size30">
      <Tabs onSelectionChange={setLanguage} selectedKey={language}>
        <TabList aria-label="Code language">
          <Tab id="js">JavaScript</Tab>
          <Tab id="ruby">Ruby</Tab>
          <Tab id="php">PHP</Tab>
          <Tab id="java">Java</Tab>
          <Tab id="csharp">C#</Tab>
          <Tab id="python">Python</Tab>
        </TabList>
        <TabPanels>
          <TabPanel id="js">
            <code>console.log(&quot;Hello&quot;)</code>
          </TabPanel>
          <TabPanel id="ruby">
            <code>puts &quot;Hello&quot;</code>
          </TabPanel>
          <TabPanel id="php">
            <code>echo &quot;Hello&quot;;</code>
          </TabPanel>
          <TabPanel id="java">
            <code>System.out.println(&quot;Hello&quot;);</code>
          </TabPanel>
          <TabPanel id="csharp">
            <code>Console.WriteLine(&quot;Hello&quot;);</code>
          </TabPanel>
          <TabPanel id="python">
            <code>print(&quot;Hello&quot;)</code>
          </TabPanel>
        </TabPanels>
      </Tabs>
      <Box marginTop="space50">
        <Button
          onPress={() => setLanguage(language === "js" ? "python" : "js")}
          variant="secondary"
        >
          {language === "js" ? "Show Python" : "Show JavaScript"}
        </Button>
      </Box>
    </Box>
  );
}

export const Overflow = meta.story({ render: () => <Code /> });

export const Custom = meta.story({
  render: () => (
    <Tabs>
      <TabList aria-label="Files" columnGap="space50" variant="full_width">
        <Tab fontWeight="fontWeightBold" id="docs">
          Documents
        </Tab>
        <Tab id="images" isDisabled>
          Images
        </Tab>
        <Tab id="downloads">Downloads</Tab>
      </TabList>
      <TabPanels paddingTop="space20">
        <TabPanel id="docs" paddingTop="space0">
          Reports
        </TabPanel>
        <TabPanel id="images">Photos</TabPanel>
        <TabPanel id="downloads">Archives</TabPanel>
      </TabPanels>
    </Tabs>
  ),
});

const folders = [
  { files: ["Report.pdf", "Notes.txt"], id: "documents", label: "Documents" },
  { files: ["Logo.png"], id: "images", label: "Images" },
];

function FolderTabs() {
  return (
    <Tabs>
      <TabList aria-label="Folders" items={folders}>
        {(folder) => (
          <Tab>
            {({ isSelected }) =>
              isSelected ? `${folder.label} (${folder.files.length})` : folder.label
            }
          </Tab>
        )}
      </TabList>
      <TabPanels items={folders}>
        {(folder) => <TabPanel id={folder.id}>{folder.files.join(", ")}</TabPanel>}
      </TabPanels>
    </Tabs>
  );
}

export const Collection = meta.story({ render: () => <FolderTabs /> });
