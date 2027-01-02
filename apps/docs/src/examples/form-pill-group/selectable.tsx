import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconMessages from "@tabler/icons-react/icons/IconMessages";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconPrinter from "@tabler/icons-react/icons/IconPrinter";
import { useState } from "react";

export default function SelectableExample() {
  const pills = ["SMS", "MMS", "Fax", "Voice", "Messaging", "Chat"];
  const [selectedSet, updateSelectedSet] = useState(new Set(["MMS", "Voice", "Chat"]));
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Enter or Space to toggle selection."
        {...pillState}
        aria-label="Products:"
      >
        {pills.map((pill) => (
          <FormPill
            key={pill}
            {...pillState}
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
            {pill === "Chat" && <Icon decorative icon={IconMessages} size="sizeIcon10" />}
            {pill === "Fax" && <Icon decorative icon={IconPrinter} size="sizeIcon10" />}
            {pill === "Messaging" && <Icon decorative icon={IconMessage} size="sizeIcon10" />}
            {pill === "Voice" && <Icon decorative icon={IconPhone} size="sizeIcon10" />}
            {pill}
          </FormPill>
        ))}
      </FormPillGroup>
    </form>
  );
}
