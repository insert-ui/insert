import { Paragraph, Stack } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Paragraph" });

export const Default = meta.story({
  render: () => (
    <>
      <Paragraph>
        Deliver critical time-sensitive messages to employees and customers at scale with the
        Programmable Messaging API.
      </Paragraph>
      <Paragraph>
        Proactively inform customers about account activity, purchase confirmations, and shipping
        notifications with the Programmable Messaging API.
      </Paragraph>
      <Paragraph marginBottom="space0">
        Build customer relationships with secure, cross-channel conversations that can include
        multiple parties, all on one platform with the Conversations API.
      </Paragraph>
    </>
  ),
});

export const CustomParagraph = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <Paragraph marginBottom="space0">
        <strong>Default paragraph.</strong> Deliver critical time-sensitive messages to employees
        and customers at scale with the Programmable Messaging API.
      </Paragraph>
      <Paragraph
        backgroundColor="colorBackgroundPrimaryWeakest"
        color="colorTextErrorStrong"
        marginBottom="space0"
        padding="space40"
      >
        <strong>Customized paragraph.</strong> Deliver critical time-sensitive messages to employees
        and customers at scale with the Programmable Messaging API.
      </Paragraph>
      <Paragraph
        backgroundColor="colorBackground"
        color="colorTextLinkStrong"
        marginBottom="space0"
        padding="space60"
      >
        <strong>Customized element paragraph.</strong> Deliver critical time-sensitive messages to
        employees and customers at scale with the Programmable Messaging API.
      </Paragraph>
    </Stack>
  ),
});
