import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function ErrorExample() {
  return (
    <form>
      <FormPillGroup
        aria-label="Products:"
        i18nKeyboardControls="Use Left and Right Arrow to move between products."
        selectedKeys={["Video", "Usage"]}
        selectionMode="multiple"
      >
        <FormPill i18nErrorLabel="Error" id="Voice" textValue="Voice" variant="error">
          Voice
        </FormPill>
        <FormPill i18nErrorLabel="Error" id="Video" textValue="Video" variant="error">
          <Icon decorative icon={IconVideo} size="sizeIcon10" />
          Video
        </FormPill>
        <FormPill i18nErrorLabel="Error" id="Verify" textValue="Verify" variant="error">
          <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
          Verify
        </FormPill>
        <FormPill i18nErrorLabel="Error" id="Usage" textValue="Usage" variant="error">
          Usage
        </FormPill>
      </FormPillGroup>
    </form>
  );
}
