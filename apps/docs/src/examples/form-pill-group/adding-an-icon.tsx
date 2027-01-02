import { FormPill, FormPillGroup, Icon, useFormPillState } from "@insert-ui/react";
import IconCreditCard from "@tabler/icons-react/icons/IconCreditCard";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconMessages from "@tabler/icons-react/icons/IconMessages";
import IconSearch from "@tabler/icons-react/icons/IconSearch";

export default function AddingAnIconExample() {
  const pillState = useFormPillState();

  return (
    <FormPillGroup
      i18nKeyboardControls="Use Left and Right Arrow to move between products."
      {...pillState}
      aria-label="Products"
    >
      <FormPill {...pillState}>
        <Icon decorative icon={IconMessage} size="sizeIcon10" />
        Messaging
      </FormPill>
      <FormPill {...pillState}>
        <Icon decorative icon={IconCreditCard} size="sizeIcon10" />
        Billing
      </FormPill>
      <FormPill {...pillState}>
        <Icon decorative icon={IconSearch} size="sizeIcon10" />
        Lookup
      </FormPill>
      <FormPill {...pillState}>
        <Icon decorative icon={IconMessages} size="sizeIcon10" />
        Conversations
      </FormPill>
    </FormPillGroup>
  );
}
