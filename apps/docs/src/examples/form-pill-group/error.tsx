import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function ErrorExample() {
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        i18nKeyboardControls="Use Left and Right Arrow to move between products."
        {...pillState}
        aria-label="Products:"
      >
        <FormPill {...pillState} i18nErrorLabel="Error" variant="error">
          Voice
        </FormPill>
        <FormPill {...pillState} i18nErrorLabel="Error" selected variant="error">
          <Icon decorative icon={IconVideo} size="sizeIcon10" />
          Video
        </FormPill>
        <FormPill {...pillState} i18nErrorLabel="Error" variant="error">
          <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
          Verify
        </FormPill>
        <FormPill {...pillState} i18nErrorLabel="Error" selected variant="error">
          Usage
        </FormPill>
      </FormPillGroup>
    </form>
  );
}
