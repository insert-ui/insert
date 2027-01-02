import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconNetwork from "@tabler/icons-react/icons/IconNetwork";
import type { Selection } from "react-aria-components/ListBox";
import { useState } from "react";

export default function SelectableAndDismissibleExample() {
  const [pills, setPills] = useState(["Proxy", "Interconnect", "Trust Hub"]);
  const [selectedSet, updateSelectedSet] = useState<Selection>(new Set(["Interconnect"]));

  return (
    <form>
      <FormPillGroup
        aria-label="Products:"
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Space to toggle selection. Press Delete or Backspace to remove."
        onSelectionChange={updateSelectedSet}
        selectedKeys={selectedSet}
        selectionMode="multiple"
      >
        {pills.map((pill, index) => (
          <FormPill
            id={pill}
            key={pill}
            onDismiss={() => {
              setPills(pills.filter((_, i) => i !== index));

              if (selectedSet !== "all" && selectedSet.has(pill)) {
                const newSelectedSet = new Set(selectedSet);
                newSelectedSet.delete(pill);
                updateSelectedSet(newSelectedSet);
              }
            }}
            textValue={pill}
          >
            {pill === "Interconnect" && <Icon decorative icon={IconNetwork} size="sizeIcon10" />}
            {pill}
          </FormPill>
        ))}
      </FormPillGroup>
    </form>
  );
}
