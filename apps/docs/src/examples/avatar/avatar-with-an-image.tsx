import { Avatar, Stack } from "@insert-ui/react";

export default function AvatarWithAnImageExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar name="Maria Ardovini" size="sizeIcon30" src="/table/avatar4.png" />
      <Avatar name="Tri O'Hara" size="sizeIcon40" src="/table/avatar1.png" />
      <Avatar name="Imani Nakai" size="sizeIcon50" src="/avatar/avatar2.png" />
      <Avatar name="Merlyn Lund" size="sizeIcon60" src="/table/avatar3.png" />
      <Avatar name="Dakota Powers" size="sizeIcon70" src="/table/avatar4.png" />
      <Avatar name="Twilio" size="sizeIcon80" src="/avatar/avatar5.png" variant="entity" />
      <Avatar name="Twilio Segment" size="sizeIcon90" src="/avatar/avatar6.png" variant="entity" />
      <Avatar
        name="Twilio Sendgrid"
        size="sizeIcon100"
        src="/avatar/avatar7.png"
        variant="entity"
      />
      <Avatar name="Twilio Paste" size="sizeIcon110" src="/avatar/avatar8.png" variant="entity" />
    </Stack>
  );
}
