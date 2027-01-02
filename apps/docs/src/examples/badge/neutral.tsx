import { Badge, Box, Icon } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

export default function NeutralExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="neutral">
        Neutral
      </Badge>
      <Badge as="span" variant="neutral">
        <Icon decorative icon={IconInfoCircle} />
        Neutral
      </Badge>
    </Box>
  );
}
