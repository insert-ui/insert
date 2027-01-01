import { Avatar, Stack } from "@insert-ui/react";

export default function AvatarWithInitialsExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar name="Trayvon Martin" size="sizeIcon30" />
      <Avatar name="Breonna Taylor" size="sizeIcon40" />
      <Avatar name="Shantel Davis" size="sizeIcon50" />
      <Avatar name="Walter Scott" size="sizeIcon60" />
      <Avatar name="Ma'Khia Bryant" size="sizeIcon70" />
      <Avatar name="George Floyd" size="sizeIcon80" />
      <Avatar name="Tamir Rice" size="sizeIcon90" />
      <Avatar name="Philando Castile" size="sizeIcon100" />
      <Avatar name="Mario Gonzalez" size="sizeIcon110" />
    </Stack>
  );
}
