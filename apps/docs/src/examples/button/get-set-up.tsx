import { Box, Button, Icon, Text } from "@insert-ui/react";
import IconArrowRight from "@tabler/icons-react/icons/IconArrowRight";
import { useState } from "react";

export default function GetSetUp() {
  const [channel, setChannel] = useState("");

  return (
    <Box display="grid" gap="space40">
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
        <Text as="h4" flexGrow={1} fontSize="fontSize60" fontWeight="fontWeightBold">
          Get set up
        </Text>
        <Button
          as="a"
          href="https://console.twilio.com/"
          i18nExternalLinkLabel="(opens the Twilio Console in a new tab)"
          variant="secondary"
        >
          Manage all services
        </Button>
        <Button as="a" href="#account-information" variant="primary">
          View account info
        </Button>
      </Box>
      <Text as="p">
        <strong>You’re ready to go!</strong> Replace the variables in your sample code with the
        account details below.
      </Text>
      <Box
        backgroundColor="colorBackgroundBody"
        borderColor="colorBorderWeaker"
        borderRadius="borderRadius20"
        borderStyle="solid"
        borderWidth="borderWidth10"
        display="grid"
        gap="space40"
        padding="space40"
      >
        <Text as="h5" fontWeight="fontWeightBold" id="account-information" tabIndex={-1}>
          Account information
        </Text>
        <Box as="dl" display="flex" flexWrap="wrap" gap="space60" margin="space0">
          <Box>
            <Text as="dt" fontWeight="fontWeightSemibold">
              Account SID
            </Text>
            <Text as="dd">AC1234</Text>
          </Box>
          <Box>
            <Text as="dt" fontWeight="fontWeightSemibold">
              Auth token
            </Text>
            <Text as="dd">
              <Text
                _focusVisible={{ boxShadow: "shadowFocus" }}
                _hover={{ color: "colorTextLinkStrong" }}
                alignItems="center"
                as="a"
                color="colorTextLink"
                display="inline-flex"
                gap="space20"
                href="#sample-auth-token"
                textDecoration="underline"
              >
                View auth token
                <Icon decorative icon={IconArrowRight} size="sizeIcon20" />
              </Text>
            </Text>
          </Box>
        </Box>
        <Box display="flex" flexWrap="wrap" gap="space30">
          <Button onPress={() => setChannel("SMS")} variant="secondary">
            Try SMS
          </Button>
          <Button onPress={() => setChannel("WhatsApp")} variant="secondary">
            Try WhatsApp
          </Button>
        </Box>
        <output>{channel && `${channel} preview: Hello from your new account!`}</output>
      </Box>
      <details>
        <summary>Sample credentials</summary>
        <Text as="p" id="sample-auth-token" tabIndex={-1}>
          Auth token for AC1234: example-only
        </Text>
      </details>
    </Box>
  );
}
