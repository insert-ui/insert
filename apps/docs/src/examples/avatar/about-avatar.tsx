import { Avatar, Stack } from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";
import IconSpeakerphone from "@tabler/icons-react/icons/IconSpeakerphone";

export default function AboutAvatarExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar name="Trayvon Martin" size="sizeIcon30" />
      <Avatar name="Breonna Taylor" size="sizeIcon40" />
      <Avatar name="Shantel Davis" size="sizeIcon50" />
      <Avatar name="Walter Scott" size="sizeIcon60" />
      <Avatar name="Maria Ardovini" size="sizeIcon70" src="/table/avatar4.png" />
      <Avatar name="Merlyn Lund" size="sizeIcon80" src="/table/avatar1.png" />
      <Avatar name="Twilio Paste" size="sizeIcon90" src="/avatar/avatar8.png" variant="entity" />
      <Avatar icon={IconSpeakerphone} name="Twilio Engage" size="sizeIcon100" variant="entity" />
      <Avatar icon={IconUser} name="Imani Nakai" size="sizeIcon110" />
    </Stack>
  );
}
