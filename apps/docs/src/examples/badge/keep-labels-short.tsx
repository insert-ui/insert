import { Badge, Box, Icon } from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";

export default function KeepLabelsShortExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Do</strong>
        <Badge as="span" variant="new">
          <Icon decorative icon={IconSparkles} />
          New component
        </Badge>
      </Box>
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Avoid</strong>
        <Badge as="span" variant="error">
          This is some very long text inside a Badge that creates a very large Badge.
        </Badge>
      </Box>
    </Box>
  );
}
