import { Box, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";

export default function Meaning() {
  return (
    <Box display="flex" gap="space50">
      <Icon icon={IconPlus} title="Add to cart" />
      <Icon decorative icon={IconPlus} />
    </Box>
  );
}
