import { Box, Button, Paragraph, Text } from "@insert-ui/react";

export default function Transcription() {
  return (
    <Box
      backgroundColor="colorBackground"
      borderRadius="borderRadius30"
      display="flex"
      flexDirection="column"
      paddingX={{ base: "space50", md: "space180" }}
      paddingY="space120"
    >
      <Box display="flex" justifyContent="center">
        <Box alt="" as="img" minWidth="size0" objectFit="contain" src="/card/marketing4.svg" />
      </Box>
      <Box>
        <Text
          as="h4"
          fontSize="fontSize70"
          fontWeight="fontWeightBold"
          lineHeight="lineHeight60"
          marginBottom="space30"
        >
          Turn your recordings into transcriptions
        </Text>
        <Paragraph>
          Next steps: Turn your voice recordings into transcripts and extra insights such as key
          phrases and compliance issues with Voice Intelligence.
        </Paragraph>
        <Button
          as="a"
          href="https://www.twilio.com/docs/voice/intelligence"
          i18nExternalLinkLabel="(opens an external page)"
          variant="primary"
        >
          Discover Voice Intelligence
        </Button>
      </Box>
    </Box>
  );
}
