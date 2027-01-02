import { Avatar, FormPill, FormPillGroup, useFormPillState } from "@insert-ui/react";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";

export default function AddingAnAvatarExample() {
  const pillState = useFormPillState();

  return (
    <FormPillGroup
      i18nKeyboardControls="Use Left and Right Arrow to move between people."
      {...pillState}
      aria-label="People"
    >
      <FormPill {...pillState}>
        <Avatar aria-hidden="true" name="Customer" size="sizeIcon30" src="/table/avatar4.png" />
        Customer
      </FormPill>
      <FormPill {...pillState}>
        <Avatar aria-hidden="true" icon={IconHeadset} name="Agent" size="sizeIcon30" />
        Agent
      </FormPill>
    </FormPillGroup>
  );
}
