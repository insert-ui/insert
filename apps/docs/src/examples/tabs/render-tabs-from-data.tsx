import { Tab, TabList, TabPanel, TabPanels, Tabs } from "@insert-ui/react";

const folders = [
  { files: ["Report.pdf", "Notes.txt"], id: "documents", label: "Documents" },
  { files: ["Logo.png"], id: "images", label: "Images" },
];

export default function FolderTabs() {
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
