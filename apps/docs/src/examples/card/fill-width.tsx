import { Anchor, Box, Button, Card, Heading, Paragraph, Stack } from "@insert-ui/react";

export default function FillWidth() {
  return (
    <Box
      columnGap="space40"
      display="grid"
      gridTemplateColumns={{ base: "1fr", md: "repeat(2,minmax(0,1fr))" }}
      rowGap="space70"
    >
      {[
        {
          description:
            "Send messages across channels and keep your customers up to date about orders, deliveries and account activity.",
          title: "Messaging",
        },
        { description: "Send alerts.", fill: true, title: "With fillWidth" },
        { description: "Send alerts.", title: "Without fillWidth" },
        {
          description:
            "Use reliable multichannel notifications to reach your customers wherever they are, from a first purchase through delivery.",
          title: "Notifications",
        },
      ].map(({ description, fill, title }) => (
        <Box display="flex" key={title}>
          <Card fillWidth={fill} padding="space50">
            <Heading
              as="h4"
              fontWeight="fontWeightBold"
              letterSpacing="normal"
              lineHeight="lineHeight60"
              variant="heading40"
            >
              {title}
            </Heading>
            <Paragraph>{description}</Paragraph>
            <Stack gap="space40" orientation="horizontal">
              <Button as="a" href="#api" variant="secondary">
                Card API
              </Button>
              <Anchor
                href="https://www.twilio.com/docs/messaging"
                i18nExternalLinkLabel="(external link)"
                showExternal
              >
                Docs
              </Anchor>
            </Stack>
          </Card>
        </Box>
      ))}
    </Box>
  );
}
