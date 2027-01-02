import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconNetwork from "@tabler/icons-react/icons/IconNetwork";
import { useState } from "react";

export default function SelectableAndDismissibleExample() {
  const [pills, setPills] = useState(["Proxy", "Interconnect", "Trust Hub"]);
  const [selectedSet, updateSelectedSet] = useState(new Set(["Interconnect"]));
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Enter or Space to toggle selection. Press Delete or Backspace to remove."
        {...pillState}
        aria-label="Products:"
      >
        {pills.map((pill, index) => (
          <FormPill
            key={pill}
            {...pillState}
            onDismiss={() => {
              setPills(pills.filter((_, i) => i !== index));

              if (selectedSet.has(pill)) {
                const newSelectedSet = new Set(selectedSet);
                newSelectedSet.delete(pill);
                updateSelectedSet(newSelectedSet);
              }
            }}
            onSelect={() => {
              const newSelectedSet = new Set(selectedSet);

              if (newSelectedSet.has(pill)) {
                newSelectedSet.delete(pill);
              } else {
                newSelectedSet.add(pill);
              }

              updateSelectedSet(newSelectedSet);
            }}
            selected={selectedSet.has(pill)}
          >
            {pill === "Interconnect" && <Icon decorative icon={IconNetwork} size="sizeIcon10" />}
            {pill}
          </FormPill>
        ))}
      </FormPillGroup>
    </form>
  );
}
