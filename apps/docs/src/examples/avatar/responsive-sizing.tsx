import { Avatar, Stack } from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";

export default function ResponsiveSizingExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar name="Toni Morrison" size={["sizeIcon20", "sizeIcon70", "sizeIcon110"]} />
      <Avatar
        name="Tri O'Hara"
        size={["sizeIcon20", "sizeIcon70", "sizeIcon110"]}
        src="/table/avatar4.png"
      />
      <Avatar
        icon={IconUser}
        name="Imani Nakai"
        size={["sizeIcon20", "sizeIcon70", "sizeIcon110"]}
      />
    </Stack>
  );
}
