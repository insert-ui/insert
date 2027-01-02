import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconDialpad from "@tabler/icons-react/icons/IconDialpad";
import { useRef, useState } from "react";

export default function DismissibleExample() {
  const [pills, setPills] = useState(["Frontline", "Phone Numbers", "Authy"]);

  const input = useRef<HTMLInputElement>(null);

  return (
    <form>
      <FormPillGroup
        aria-label="Products:"
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Delete or Backspace to remove."
      >
        {pills.map((pill, index) => (
          <FormPill
            id={pill}
            key={pill}
            onDismiss={() => {
              if (pills.length === 1) {
                input.current?.focus();
              }

              setPills(pills.filter((_, i) => i !== index));
            }}
            textValue={pill}
          >
            {pill === "Phone Numbers" && <Icon decorative icon={IconDialpad} size="sizeIcon10" />}
            {pill}
          </FormPill>
        ))}
      </FormPillGroup>
      <label>
        Search products <input ref={input} />
      </label>
    </form>
  );
}
