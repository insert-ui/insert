import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconDialpad from "@tabler/icons-react/icons/IconDialpad";
import { useState } from "react";

export default function DismissibleExample() {
  const [pills, setPills] = useState(["Frontline", "Phone Numbers", "Authy"]);
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Delete or Backspace to remove."
        {...pillState}
        aria-label="Products:"
      >
        {pills.map((pill, index) => (
          <FormPill
            key={pill}
            {...pillState}
            onDismiss={() => {
              setPills(pills.filter((_, i) => i !== index));
            }}
          >
            {pill === "Phone Numbers" && <Icon decorative icon={IconDialpad} size="sizeIcon10" />}
            {pill}
          </FormPill>
        ))}
      </FormPillGroup>
    </form>
  );
}
