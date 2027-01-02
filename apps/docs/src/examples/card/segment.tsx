import { Box, Button, Card, Heading, Icon, Paragraph } from "@insert-ui/react";
import IconChartPie from "@tabler/icons-react/icons/IconChartPie";

export default function Segment() {
  return (
    <Card>
      <Box alignItems="start" display="flex" flexWrap="wrap" gap="space40">
        <Box
          alt=""
          as="img"
          minWidth="size0"
          objectFit="contain"
          src="/card/marketing3.svg"
          width="size20"
        />
        <Box flex="1 1 15rem" minWidth="size0">
          <Box paddingBottom="space70">
            <Box
              alignItems="center"
              as="span"
              backgroundColor="colorBackgroundPrimaryWeakest"
              borderRadius="borderRadius20"
              display="inline-flex"
              gap="space20"
              padding="space20"
            >
              <Icon decorative icon={IconChartPie} />
              Twilio Segment CDP
            </Box>
          </Box>
          <Heading
            as="h4"
            fontWeight="fontWeightBold"
            letterSpacing="normal"
            lineHeight="lineHeight60"
            marginBottom="space30"
            variant="heading20"
          >
            Know your customers personally with Twilio Segment
          </Heading>
          <Paragraph>
            You can now use your Twilio credentials to log in and explore Segment, our customer data
            platform. Combine data across the customer lifecycle into a single, golden profile with
            our CDP.
          </Paragraph>
          <Button
            as="a"
            href="https://app.segment.com/login"
            i18nExternalLinkLabel="(opens an external page)"
            variant="secondary"
          >
            Log in to Segment with Twilio
          </Button>
        </Box>
      </Box>
    </Card>
  );
}
