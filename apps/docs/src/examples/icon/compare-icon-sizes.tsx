import { Box, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";

export default function IconSizes() {
  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space50">
      <Icon icon={IconPlus} size="sizeIcon10" title="Add to cart" />
      <Icon icon={IconPlus} size="sizeIcon20" title="Add to cart" />
      <Icon icon={IconPlus} size="sizeIcon30" title="Add to cart" />
      <Icon icon={IconPlus} size="sizeIcon40" title="Add to cart" />
    </Box>
  );
}
