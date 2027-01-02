import { useState } from "react";
import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function TreeVariantForFiltersExample() {
  const [filter, setFilter] = useState("");

  return (
    <form>
      <FormPillGroup
        aria-label="Products:"
        i18nKeyboardControls="Use Left and Right Arrow to move between products. Press Enter to open a filter."
        onAction={(key) => setFilter(String(key))}
      >
        <FormPill id="Voice">Voice</FormPill>
        <FormPill id="Video" textValue="Video">
          <Icon decorative icon={IconVideo} size="sizeIcon10" />
          Video
        </FormPill>
        <FormPill id="Verify" textValue="Verify">
          <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
          Verify
        </FormPill>
      </FormPillGroup>
      {filter && (
        <label>
          {filter} filter <input key={filter} />
        </label>
      )}
    </form>
  );
}
