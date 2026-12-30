import { Box, Text } from "@insert-ui/react";

export function AccountPanel() {
  return (
    <Box
      as="article"
      backgroundColor="colorBackgroundBody"
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius30"
      borderStyle="solid"
      borderWidth="borderWidth10"
      boxShadow="shadowElevation20"
      display="grid"
      gap={["space40", "space60"]}
      padding={["space50", "space70"]}
    >
      <Box alignItems="center" display="flex" gap={["space40", "space60"]}>
        <Box
          alignItems="center"
          aria-hidden
          backgroundColor="colorBackgroundDecorative40Weakest"
          borderRadius="borderRadiusCircle"
          color="colorTextDecorative40"
          display="flex"
          flexShrink={0}
          fontWeight="fontWeightSemibold"
          justifyContent="center"
          size="sizeSquare150"
        >
          JD
        </Box>
        <Box>
          <Text as="h3" fontSize="fontSize60" fontWeight="fontWeightBold" lineHeight="lineHeight60">
            Jordan Davis
          </Text>
          <Text as="p" color="colorTextWeak" fontSize="fontSize40" lineHeight="lineHeight40">
            Account owner
          </Text>
        </Box>
      </Box>
      <Box
        borderTopColor="colorBorderWeaker"
        borderTopStyle="solid"
        borderTopWidth="borderWidth10"
        paddingTop={["space40", "space50"]}
      >
        <Text
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _hover={{ color: "colorTextLinkStrong" }}
          as="a"
          borderRadius="borderRadius10"
          color="colorTextLink"
          fontSize="fontSize40"
          href="mailto:jordan@example.com"
          lineHeight="lineHeight40"
          outline="2px solid transparent"
          textDecoration="underline"
        >
          Email Jordan
        </Text>
      </Box>
    </Box>
  );
}
