import { Badge, Box, Icon } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";

export default function WarningExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="warning">
        Warning
      </Badge>
      <Badge as="span" variant="warning">
        <Icon decorative icon={IconAlertTriangle} />
        Warning
      </Badge>
    </Box>
  );
}
