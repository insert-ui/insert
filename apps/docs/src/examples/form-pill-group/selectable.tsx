import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconMessages from "@tabler/icons-react/icons/IconMessages";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconPrinter from "@tabler/icons-react/icons/IconPrinter";
import type { Selection } from "react-aria-components/ListBox";
import { useState } from "react";

export default function SelectableExample() {
  const pills = ["SMS", "MMS", "Fax", "Voice", "Messaging", "Chat"];
  const [selectedSet, updateSelectedSet] = useState<Selection>(new Set(["MMS", "Voice", "Chat"]));

  return (
    <form>
      <FormPillGroup
        aria-label="Products:"
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Space to toggle selection."
        onSelectionChange={updateSelectedSet}
        selectedKeys={selectedSet}
        selectionMode="multiple"
      >
        {pills.map((pill) => (
          <FormPill id={pill} key={pill} textValue={pill}>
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
