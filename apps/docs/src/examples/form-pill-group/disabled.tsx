import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function DisabledExample() {
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        i18nKeyboardControls="Use Left and Right Arrow to move between products."
        {...pillState}
        aria-label="Products:"
      >
        <FormPill {...pillState} disabled>
          Voice
        </FormPill>
        <FormPill {...pillState} disabled>
          <Icon decorative icon={IconVideo} size="sizeIcon10" />
          Video
        </FormPill>
        <FormPill {...pillState} disabled>
          <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
          Verify
        </FormPill>
        <FormPill {...pillState} disabled>
          Usage
        </FormPill>
      </FormPillGroup>
    </form>
  );
}
