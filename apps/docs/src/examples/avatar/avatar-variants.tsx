import { Avatar, Stack } from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";
import IconBuilding from "@tabler/icons-react/icons/IconBuilding";

export default function AvatarVariantsExample() {
  return (
    <Stack gap="space40" orientation="horizontal">
      <Avatar icon={IconUser} name="user example" variant="user" />
      <Avatar icon={IconBuilding} name="entity example" variant="entity" />
    </Stack>
  );
}
