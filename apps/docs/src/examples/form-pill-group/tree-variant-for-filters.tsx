import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function TreeVariantForFiltersExample() {
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        i18nKeyboardControls="Use Left and Right Arrow to move between products."
        {...pillState}
        aria-label="Products:"
        variant="tree"
      >
        <FormPill {...pillState}>Voice</FormPill>
        <FormPill {...pillState}>
          <Icon decorative icon={IconVideo} size="sizeIcon10" />
          Video
        </FormPill>
        <FormPill {...pillState}>
          <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
          Verify
        </FormPill>
      </FormPillGroup>
    </form>
  );
}
