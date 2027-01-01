import { Avatar, Stack } from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";
import IconSpeakerphone from "@tabler/icons-react/icons/IconSpeakerphone";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconSitemap from "@tabler/icons-react/icons/IconSitemap";
import IconNetwork from "@tabler/icons-react/icons/IconNetwork";

export default function AvatarWithAnIconExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar icon={IconUser} name="Dakota Powers" size="sizeIcon30" />
      <Avatar icon={IconUser} name="Maria Ardovini" size="sizeIcon40" />
      <Avatar icon={IconUser} name="Imani Nakai" size="sizeIcon50" />
      <Avatar icon={IconUser} name="Merlyn Lund" size="sizeIcon60" />
      <Avatar icon={IconSpeakerphone} name="Twilio Engage" size="sizeIcon70" variant="entity" />
      <Avatar icon={IconHeadset} name="Twilio Flex" size="sizeIcon80" variant="entity" />
      <Avatar icon={IconPhone} name="Twilio Voice" size="sizeIcon90" variant="entity" />
      <Avatar icon={IconSitemap} name="Twilio Studio" size="sizeIcon100" variant="entity" />
      <Avatar icon={IconNetwork} name="Twilio Interconnect" size="sizeIcon110" variant="entity" />
    </Stack>
  );
}
