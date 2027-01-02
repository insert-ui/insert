import { Badge, Box, Icon } from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";

export default function NewBadgeExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="new">
        New
      </Badge>
      <Badge as="span" variant="new">
        <Icon decorative icon={IconSparkles} />
        New
      </Badge>
    </Box>
  );
}
