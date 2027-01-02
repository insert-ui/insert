import { Box, Card, Heading, Paragraph, Stack } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Card" });

export const Default = meta.story({
  render: () => (
    <Card aria-labelledby="notifications">
      <Heading
        as="h2"
        fontWeight="fontWeightBold"
        id="notifications"
        letterSpacing="normal"
        marginBottom="space0"
        variant="heading50"
      >
        Notifications
      </Heading>
      <Paragraph marginBottom="space0">
        Proactively inform customers about account activity, purchase confirmations, and shipping
        notifications with the Programmable Messaging API.
      </Paragraph>
    </Card>
  ),
});

export const Padding = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <Card aria-label="Notifications" padding="space60">
        Notifications
      </Card>
      <Card aria-label="Mass Alerts" padding="space200">
        Mass Alerts
      </Card>
      <Card aria-label="Marketing Messages" padding="space0">
        Marketing Messages
      </Card>
      <Card
        aria-label="Individual sides"
        paddingBottom="space40"
        paddingLeft="space50"
        paddingRight="space30"
        paddingTop="space20"
      >
        Different padding on each side
      </Card>
    </Stack>
  ),
});

export const Attributes = meta.story({
  render: () => (
    <Card
      aria-atomic
      aria-busy
      aria-label="Conversations"
      data-qahook="ZeCard!"
      title="Conversations"
    >
      Build customer relationships with secure, cross-channel conversations that can include
      multiple parties, all on one platform with the Conversations API.
    </Card>
  ),
});

export const FillHeight = meta.story({
  render: () => (
    <Box
      display="grid"
      gap="space30"
      gridTemplateColumns="repeat(2,minmax(0,1fr))"
      overflowWrap="anywhere"
    >
      {[false, true].map((fill) => (
        <Box height="size30" key={String(fill)}>
          <Card aria-label={fill ? "Full height" : "Content height"} fillHeight={fill}>
            {fill ? "Full height" : "Content height"}
          </Card>
        </Box>
      ))}
    </Box>
  ),
});

export const FillWidth = meta.story({
  render: () => (
    <Stack alignItems="start" gap="space40" orientation="vertical">
      <Card aria-label="Content width">Content width</Card>
      <Card aria-label="Full width" fillWidth>
        Full width
      </Card>
      <Box alignSelf="stretch" display="flex" height="size20">
        <Card aria-label="Both dimensions" fillHeight fillWidth>
          Full height and width
        </Card>
      </Box>
    </Stack>
  ),
});

export const CustomCard = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <Card aria-label="Default">Default</Card>
      <Card
        aria-label="Customized"
        backgroundColor="colorBackground"
        borderColor="colorBorderPrimary"
      >
        Customized
      </Card>
      <Card
        aria-label="Custom alert"
        backgroundColor="colorBackgroundPrimaryWeakest"
        borderColor="colorBorderDestructive"
        padding={{ base: "space50", md: "space200" }}
      >
        Custom alert
      </Card>
    </Stack>
  ),
});
