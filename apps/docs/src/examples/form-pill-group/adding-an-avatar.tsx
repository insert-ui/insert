import { Avatar, FormPill, FormPillGroup } from "@insert-ui/react";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";

export default function AddingAnAvatarExample() {
  return (
    <FormPillGroup
      aria-label="People"
      i18nKeyboardControls="Use Left and Right Arrow to move between people."
    >
      <FormPill id="Customer" textValue="Customer">
        <Avatar aria-hidden="true" name="Customer" size="sizeIcon30" src="/table/avatar4.png" />
        Customer
      </FormPill>
      <FormPill id="Agent" textValue="Agent">
        <Avatar aria-hidden="true" icon={IconHeadset} name="Agent" size="sizeIcon30" />
        Agent
      </FormPill>
    </FormPillGroup>
  );
}
