import { Badge, Box, Icon } from "@insert-ui/react";
import IconCircleCheck from "@tabler/icons-react/icons/IconCircleCheck";

export default function SuccessBadgeExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="success">
        Success
      </Badge>
      <Badge as="span" variant="success">
        <Icon decorative icon={IconCircleCheck} />
        Success
      </Badge>
    </Box>
  );
}
