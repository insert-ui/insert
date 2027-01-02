import { Badge, Box, Icon } from "@insert-ui/react";
import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";

export default function ErrorBadgeExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="error">
        Error
      </Badge>
      <Badge as="span" variant="error">
        <Icon decorative icon={IconAlertOctagonFilled} />
        Error
      </Badge>
    </Box>
  );
}
