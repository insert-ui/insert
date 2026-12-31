import { Box, Button, ScreenReaderOnly, Text } from "@insert-ui/react";
import { useState } from "react";

export default function FlexCard() {
  const [launched, setLaunched] = useState(false);

  return (
    <Box
      aria-labelledby="flex"
      as="section"
      backgroundColor="colorBackgroundBodyElevation"
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius20"
      borderStyle="solid"
      borderWidth="borderWidth10"
      padding="space60"
    >
      <ScreenReaderOnly as="h3" id="flex">
        Flex
      </ScreenReaderOnly>
      <Text as="p">
        Deploy an omnichannel contact center in minutes. Customize every part of the experience,
        including the agent desktop, channels, interaction routing, and reporting. Use REST APIs and
        web frameworks such as React.js.
      </Text>
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" marginTop="space50">
        <Button onPress={() => setLaunched(true)} variant="primary">
          Launch Flex
        </Button>
        <Text
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _hover={{ color: "colorTextLinkStrong" }}
          as="a"
          color="colorTextLink"
          href="#flex-projects"
          textDecoration="underline"
        >
          View all projects
        </Text>
      </Box>
      <Text role="status">{launched && "Flex is ready. No calls are waiting."}</Text>
      <Box
        _focusVisible={{ boxShadow: "shadowFocus" }}
        display="none"
        {...{ "&:target": { display: "block" } }}
        id="flex-projects"
        marginTop="space50"
        tabIndex={-1}
      >
        <strong>All projects</strong>
        <ul>
          <li>Flex</li>
          <li>Customer surveys</li>
        </ul>
      </Box>
    </Box>
  );
}
