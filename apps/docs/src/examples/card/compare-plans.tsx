import { Box, Button, Card, Heading, Icon, Paragraph, Separator, Stack } from "@insert-ui/react";
import IconBrandTwilio from "@tabler/icons-react/icons/IconBrandTwilio";
import IconCheck from "@tabler/icons-react/icons/IconCheck";
import IconUserCircle from "@tabler/icons-react/icons/IconUserCircle";

export default function ComparePlans() {
  return (
    <Box
      display="grid"
      gap="space60"
      gridTemplateColumns={{ base: "1fr", md: "repeat(2, minmax(0,1fr))" }}
    >
      {["Free", "Twilio Developer"].map((plan) => {
        const free = plan === "Free";

        return (
          <Card key={plan} paddingX="space70" paddingY="space100">
            <Box
              alignItems="center"
              as="span"
              backgroundColor={
                free ? "colorBackgroundSuccessWeakest" : "colorBackgroundPrimaryWeakest"
              }
              borderRadius="borderRadius20"
              display="inline-flex"
              gap="space20"
              padding="space20"
            >
              {!free && <Icon decorative icon={IconBrandTwilio} />}
              {free ? "Current plan" : "Exclusively available to you"}
            </Box>
            <Stack alignItems="center" gap="space50" marginTop="space70" orientation="vertical">
              <Box display="flex">
                <Icon decorative icon={IconUserCircle} size="sizeIcon90" />
                {!free && <Icon decorative icon={IconUserCircle} size="sizeIcon90" />}
              </Box>
              <Heading
                as="h4"
                fontSize="fontSize50"
                fontWeight="fontWeightBold"
                letterSpacing="normal"
                marginBottom="space30"
                variant="heading30"
              >
                {plan}
              </Heading>
              <Paragraph marginBottom="space0">$0 / month</Paragraph>
              <Button
                as="a"
                href="https://www.twilio.com/en-us/help/sales"
                i18nExternalLinkLabel="(opens an external page)"
                variant={free ? "secondary" : "primary"}
              >
                {free ? "Contact us to change plan" : "Contact us to upgrade"}
              </Button>
            </Stack>
            <Separator marginY="space70" orientation="horizontal" />
            <Stack as="ul" gap="space30" margin="space0" orientation="vertical" padding="space0">
              {["10 seats", "3 sources", "1 warehouse destination", "10,000 MTU"].map((feature) => (
                <Box alignItems="center" as="li" display="flex" gap="space20" key={feature}>
                  <Icon color="colorTextIconAvailable" decorative icon={IconCheck} />
                  {feature}
                </Box>
              ))}
            </Stack>
          </Card>
        );
      })}
    </Box>
  );
}
