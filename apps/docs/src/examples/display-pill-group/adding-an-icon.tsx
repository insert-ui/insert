import { DisplayPill, DisplayPillGroup, Icon } from "@insert-ui/react";
import IconCreditCard from "@tabler/icons-react/icons/IconCreditCard";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconMessages from "@tabler/icons-react/icons/IconMessages";
import IconSearch from "@tabler/icons-react/icons/IconSearch";

export default function AddingAnIconExample() {
  return (
    <DisplayPillGroup aria-label="Products">
      <DisplayPill>
        <Icon decorative icon={IconMessage} size="sizeIcon10" />
        Messaging
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconCreditCard} size="sizeIcon10" />
        Billing
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconSearch} size="sizeIcon10" />
        Lookup
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconMessages} size="sizeIcon10" />
        Conversations
      </DisplayPill>
    </DisplayPillGroup>
  );
}
