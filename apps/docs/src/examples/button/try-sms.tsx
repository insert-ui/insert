import { Box, Icon, Text } from "@insert-ui/react";
import IconExternalLink from "@tabler/icons-react/icons/IconExternalLink";

const resources = [
  {
    description: "Send SMS messages from your Python app with a few lines of code.",
    heading: "Learn how to send",
    href: "https://www.twilio.com/docs/messaging/quickstart/python",
    label: "See Quickstart Guide",
    title: "Build a prototype",
  },
  {
    description: "Use Twilio’s REST API to send an SMS when an order ships.",
    heading: "Get sample code",
    href: "#sms-sample-code",
    label: "Get SMS sample code",
    title: "SMS notifications",
  },
];

export default function TrySms() {
  return (
    <Box display="grid" gap="space40">
      <Text as="h4" fontSize="fontSize60" fontWeight="fontWeightBold">
        Try SMS
      </Text>
      <Box aria-label="Try SMS" as="nav" display="flex" flexWrap="wrap" gap="space40">
        <Text
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _hover={{ color: "colorTextLinkStrong" }}
          as="a"
          color="colorTextLink"
          href="#send-sms"
          textDecoration="underline"
        >
          Send SMS
        </Text>
        <Text
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _hover={{ color: "colorTextLinkStrong" }}
          as="a"
          color="colorTextLink"
          href="#code-resources"
          textDecoration="underline"
        >
          Code Resources
        </Text>
      </Box>
      <Box
        aria-label="Code Resources"
        as="section"
        display="grid"
        gap="space40"
        gridTemplateColumns={["1fr", "1fr 1fr"]}
        id="code-resources"
        tabIndex={-1}
      >
        {resources.map(({ description, heading, href, label, title }) => (
          <Box display="grid" gap="space30" gridTemplateRows="auto 1fr" key={href}>
            <Text as="h5" fontSize="fontSize50" fontWeight="fontWeightBold">
              {heading}
            </Text>
            <Box
              backgroundColor="colorBackgroundBody"
              borderColor="colorBorderWeaker"
              borderRadius="borderRadius20"
              borderStyle="solid"
              borderWidth="borderWidth10"
              display="grid"
              gap="space30"
              gridTemplateRows="auto 1fr auto"
              padding="space40"
            >
              <Text as="h6" fontWeight="fontWeightBold">
                {title}
              </Text>
              <Text as="p">{description}</Text>
              <Text
                _focusVisible={{ boxShadow: "shadowFocus" }}
                _hover={{ color: "colorTextLinkStrong" }}
                alignItems="center"
                as="a"
                color="colorTextLink"
                display="flex"
                gap="space20"
                href={href}
                justifySelf="end"
                textDecoration="underline"
              >
                {label}
                {href.startsWith("https://") && (
                  <Icon icon={IconExternalLink} size="sizeIcon20" title="(external page)" />
                )}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
      <details>
        <summary>Order notification in Python</summary>
        <Text as="p" id="send-sms" tabIndex={-1}>
          To send an SMS, use your store number as the sender and the customer’s number as the
          recipient.
        </Text>
        <Box
          as="pre"
          id="sms-sample-code"
          overflowWrap="anywhere"
          tabIndex={-1}
          whiteSpace="pre-wrap"
        >
          <code>{`client.messages.create(
    body="Your order has shipped.",
    from_=store_number,
    to=customer_number,
)`}</code>
        </Box>
      </details>
      <Text as="p">
        For more information or help,{" "}
        <Text
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _hover={{ color: "colorTextLinkStrong" }}
          as="a"
          color="colorTextLink"
          href="#business-development"
          textDecoration="underline"
        >
          contact our new business development team
        </Text>
        . We have experience delivering messages to each of these countries. We can help you plan
        your messaging program.
      </Text>
      <details>
        <summary>Contact details</summary>
        <Text as="p" id="business-development" overflowWrap="anywhere" tabIndex={-1}>
          New business development team · business@example.com
        </Text>
      </details>
    </Box>
  );
}
