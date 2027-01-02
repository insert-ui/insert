import { Avatar, DisplayPill, DisplayPillGroup } from "@insert-ui/react";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";

export default function AddingAnAvatarExample() {
  return (
    <DisplayPillGroup aria-label="People">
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
