import { Box, ExampleText, Paragraph } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Example Text" });

export const Default = meta.story({
  render: () => <ExampleText>HTTPBin echoes data in your HTTP request back to you</ExampleText>,
});

export const Inline = meta.story({
  render: () => (
    <Box maxWidth="size50">
      <Paragraph>
        To create your account, provide your full name, a valid email address and a secure password.
        Your password must contain at least eight characters, including uppercase letters, lowercase
        letters, numbers and a special character. For example,{" "}
        <ExampleText>Password123!</ExampleText> meets these format rules. You may need to verify
        your email address with a link in your inbox.
      </Paragraph>
    </Box>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Box
      as="span"
      backgroundColor="colorBackgroundBrand10"
      borderRadius="borderRadius30"
      display="inline-block"
      padding="space30"
    >
      <ExampleText fontFamily="fontFamilyCode">
        HTTPBin echoes data in your HTTP request back to you
      </ExampleText>
    </Box>
  ),
});
