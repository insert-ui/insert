import { Box, Text } from "@insert-ui/react";

export default function ConfirmationLabels() {
  return (
    <Box
      as="dl"
      display="grid"
      gap="space50"
      gridTemplateColumns={["1fr", "1fr 1fr"]}
      margin="space0"
    >
      <Box>
        <Text as="dt" fontSize="fontSize50" fontWeight="fontWeightBold" lineHeight="lineHeight50">
          Delete draft
        </Text>
        <Text as="dd">You know what you will lose before you confirm.</Text>
      </Box>
      <Box>
        <Text as="dt" fontSize="fontSize50" fontWeight="fontWeightBold" lineHeight="lineHeight50">
          OK
        </Text>
        <Text as="dd">You have to reread the dialog to find out what OK will do.</Text>
      </Box>
    </Box>
  );
}
