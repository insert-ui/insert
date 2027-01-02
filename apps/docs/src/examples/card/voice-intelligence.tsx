import { Box, Button, Card, Heading, Paragraph } from "@insert-ui/react";

export default function VoiceIntelligence() {
  return (
    <Card>
      <Box alignItems="start" display="flex" flexWrap="wrap" gap="space90">
        <Box
          alt=""
          as="img"
          minWidth="size0"
          objectFit="contain"
          src="/card/marketing1.png"
          width="size20"
        />
        <Box flex="1 1 15rem" minWidth="size0">
          <Heading
            as="h4"
            fontSize="fontSize50"
            fontWeight="fontWeightBold"
            letterSpacing="normal"
            marginBottom="space30"
            variant="heading30"
          >
            Transform your unstructured voice data into actionable insights
          </Heading>
          <Paragraph>Get accurate transcriptions, and use AI-powered language operators.</Paragraph>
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
    </Card>
  );
}
