import { Avatar, DisplayPill, DisplayPillGroup, Icon } from "@insert-ui/react";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconPhoto from "@tabler/icons-react/icons/IconPhoto";

export default function AboutDisplayPillGroupExample() {
  return (
    <DisplayPillGroup aria-label="Products">
      <DisplayPill>Voice</DisplayPill>
      <DisplayPill href="https://google.com">Studio</DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconMessage} size="sizeIcon10" />
        SMS
      </DisplayPill>
      <DisplayPill href="https://google.com">
        <Icon decorative icon={IconPhoto} size="sizeIcon10" />
        MMS
      </DisplayPill>
      <DisplayPill>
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
