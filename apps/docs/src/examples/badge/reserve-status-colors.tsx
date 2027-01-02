import { Badge, Box, Icon } from "@insert-ui/react";
import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";

export default function ReserveStatusColorsExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box>
        <strong>Do</strong>
        <Box display="grid" gap="space30">
          <Badge as="span" variant="warning">
            <Icon decorative icon={IconAlertTriangle} />
            Token expiring
          </Badge>
          <Badge as="span" variant="error">
            <Icon decorative icon={IconAlertOctagonFilled} />
            Token missing
          </Badge>
        </Box>
      </Box>
      <Box>
        <strong>Avoid</strong>
        <Box display="grid" gap="space30">
          <Badge as="span" variant="warning">
            Inbound
          </Badge>
          <Badge as="span" variant="error">
            Outbound
          </Badge>
        </Box>
      </Box>
    </Box>
  );
}
