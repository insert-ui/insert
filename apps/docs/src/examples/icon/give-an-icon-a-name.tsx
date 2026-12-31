import { Icon, Text } from "@insert-ui/react";
import IconLock from "@tabler/icons-react/icons/IconLock";

export default function Calendar() {
  return (
    <Text alignItems="center" as="p" display="flex" gap="space20">
      <Icon icon={IconLock} title="Private" />
      Team calendar
    </Text>
  );
}
