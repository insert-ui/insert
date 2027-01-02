import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function DisabledExample() {
  return (
    <form>
      <FormPillGroup
        aria-label="Products:"
        i18nKeyboardControls="Use Left and Right Arrow to move between products."
      >
        <FormPill id="Voice" isDisabled textValue="Voice">
          Voice
        </FormPill>
        <FormPill id="Video" isDisabled textValue="Video">
          <Icon decorative icon={IconVideo} size="sizeIcon10" />
          Video
        </FormPill>
        <FormPill id="Verify" isDisabled textValue="Verify">
          <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
          Verify
        </FormPill>
        <FormPill id="Usage" isDisabled textValue="Usage">
          Usage
        </FormPill>
      </FormPillGroup>
    </form>
  );
}
