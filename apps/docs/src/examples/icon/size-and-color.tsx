import { Box, Icon, Text } from "@insert-ui/react";
import IconLoader from "@tabler/icons-react/icons/IconLoader";

export default function Loading() {
  return (
    <Box display="grid" gap="space40">
      <Text alignItems="center" as="p" display="flex" gap="space20">
        <Icon color="colorTextError" decorative icon={IconLoader} />
        Retrying upload
      </Text>
      <Text
        alignItems="center"
        as="p"
        backgroundColor="colorBackgroundBodyInverse"
        borderRadius="borderRadius20"
        color="colorTextInverse"
        display="flex"
        gap="space20"
        padding="space30"
      >
        <Icon decorative icon={IconLoader} />
        Loading files
      </Text>
    </Box>
  );
}
