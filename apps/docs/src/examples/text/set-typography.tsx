import { Box, Text } from "@insert-ui/react";

export default function ArticleIntro() {
  return (
    <Box display="grid" gap="space50">
      <Text
        as="h3"
        fontFamily="fontFamilyDisplay"
        fontSize="fontSize70"
        fontWeight="fontWeightMedium"
        lineHeight="lineHeight70"
      >
        Install the package
      </Text>
      <Text as="p" fontFamily="fontFamilyText">
        Run{" "}
        <Text as="code" fontFamily="fontFamilyCode">
          npm install
        </Text>{" "}
        before you start the app.
      </Text>
    </Box>
  );
}
