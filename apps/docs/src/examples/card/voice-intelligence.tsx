import { Box, Button, Card, Paragraph, Text } from "@insert-ui/react";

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
          <Text
            as="h4"
            fontSize="fontSize50"
            fontWeight="fontWeightBold"
            lineHeight="lineHeight60"
            marginBottom="space30"
          >
            Transform your unstructured voice data into actionable insights
          </Text>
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
