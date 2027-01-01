import { Avatar, AvatarGroup } from "@insert-ui/react";

export default function DefaultAvatarGroupExample() {
  return (
    <AvatarGroup size="sizeIcon70" variant="user">
      <Avatar name="Maria Ardovini" src="/table/avatar4.png" />
      <Avatar name="Tri O'Hara" src="/table/avatar1.png" />
      <Avatar name="Imani Nakai" src="/avatar/avatar2.png" />
    </AvatarGroup>
  );
}
