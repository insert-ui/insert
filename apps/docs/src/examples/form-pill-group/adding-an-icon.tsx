import { FormPill, FormPillGroup, Icon } from "@insert-ui/react";
import IconCreditCard from "@tabler/icons-react/icons/IconCreditCard";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconMessages from "@tabler/icons-react/icons/IconMessages";
import IconSearch from "@tabler/icons-react/icons/IconSearch";

export default function AddingAnIconExample() {
  return (
    <FormPillGroup
      aria-label="Products"
      i18nKeyboardControls="Use Left and Right Arrow to move between products."
    >
      <FormPill id="Messaging" textValue="Messaging">
        <Icon decorative icon={IconMessage} size="sizeIcon10" />
        Messaging
      </FormPill>
      <FormPill id="Billing" textValue="Billing">
        <Icon decorative icon={IconCreditCard} size="sizeIcon10" />
        Billing
      </FormPill>
      <FormPill id="Lookup" textValue="Lookup">
        <Icon decorative icon={IconSearch} size="sizeIcon10" />
        Lookup
      </FormPill>
      <FormPill id="Conversations" textValue="Conversations">
        <Icon decorative icon={IconMessages} size="sizeIcon10" />
        Conversations
      </FormPill>
    </FormPillGroup>
  );
}
