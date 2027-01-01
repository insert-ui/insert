import { Avatar, Stack } from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";

export default function ChangingTheColorOfAnAvatarExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar color="default" icon={IconUser} name="Merlyn Lund" />
      <Avatar color="decorative10" icon={IconUser} name="Maria Ardovini" />
      <Avatar color="decorative20" icon={IconUser} name="Imani Nakai" />
      <Avatar color="decorative30" icon={IconUser} name="Dakota Powers" />
      <Avatar color="decorative40" icon={IconUser} name="Tri O'Hara" />
    </Stack>
  );
}
