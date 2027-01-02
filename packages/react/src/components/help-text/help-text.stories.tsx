import { Box, HelpText, Input, Label } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Help Text" });

export const Default = meta.story({
  render: () => (
    <>
      <Label htmlFor="email">Email address</Label>
      <Input aria-describedby="email-help" id="email" type="email" />
      <HelpText id="email-help">Use your work email address.</HelpText>
      <HelpText variant="error">Please enter a valid email.</HelpText>
      <HelpText variant="success">Email validated.</HelpText>
      <HelpText variant="warning">This address is outside your organization.</HelpText>
      <Box maxWidth="size20">
        <HelpText variant="error">Please enter a valid email.</HelpText>
      </Box>
    </>
  ),
});

export const Inverse = meta.story({
  render: () => (
    <Box backgroundColor="colorBackgroundBodyInverse" padding="space70">
      <Label htmlFor="title" variant="inverse">
        Job title
      </Label>
      <Input aria-describedby="title-help" id="title" type="text" variant="inverse" />
      <HelpText id="title-help" variant="inverse">
        Limit to 60 characters.
      </HelpText>
      <HelpText variant="error_inverse">Shorten the title to 60 characters.</HelpText>
    </Box>
  ),
});

export const Customized = meta.story({
  render: () => (
    <>
      <HelpText color="colorTextSuccess" fontWeight="fontWeightBold" marginTop="space0">
        Enter a phone number.
      </HelpText>
      <HelpText color="colorTextWarningStrong" variant="error">
        Enter a valid phone number.
      </HelpText>
      <HelpText color="colorTextLinkStrong" variant="success">
        Phone number validated.
      </HelpText>
      <HelpText color="colorTextErrorStronger" element="PHONE_WARNING" variant="warning">
        Check the country code.
      </HelpText>
    </>
  ),
});
