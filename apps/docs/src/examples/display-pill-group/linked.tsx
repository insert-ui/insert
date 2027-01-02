import { Avatar, DisplayPill, DisplayPillGroup, Icon } from "@insert-ui/react";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";
import IconPhone from "@tabler/icons-react/icons/IconPhone";

export default function LinkedExample() {
  return (
    <DisplayPillGroup aria-label="Products">
      <DisplayPill href="https://google.com">Authy</DisplayPill>
      <DisplayPill href="https://google.com">
        <Icon decorative icon={IconPhone} size="sizeIcon10" />
        Phone Numbers
      </DisplayPill>
      <DisplayPill href="https://google.com">
        <Icon decorative icon={IconHeadset} size="sizeIcon10" />
        Frontline
      </DisplayPill>
      <DisplayPill href="https://google.com">
        <Avatar aria-hidden="true" name="Customer" size="sizeIcon10" src="/table/avatar4.png" />
        Customer
      </DisplayPill>
      <DisplayPill href="https://google.com">
        <Avatar aria-hidden="true" icon={IconHeadset} name="Agent" size="sizeIcon10" />
        Agent
      </DisplayPill>
    </DisplayPillGroup>
  );
}
