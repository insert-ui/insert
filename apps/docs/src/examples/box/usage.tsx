import { Box } from "@insert-ui/react";

export default function BoxUsage() {
  return (
    <Box
      _hover={{
        backgroundColor: "colorBackgroundPrimary",
        color: "colorTextInverse",
        padding: "space70",
      }}
      as="article"
      backgroundColor="colorBackgroundBody"
      color="colorText"
      padding="space60"
    >
      Foo
    </Box>
  );
}
