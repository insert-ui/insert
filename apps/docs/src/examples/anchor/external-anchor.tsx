import { Anchor, Box } from "@insert-ui/react";

export default function DonationLink() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space40">
      <Anchor
        href="https://www.nlg-npap.org/donate/"
        i18nExternalLinkLabel="(link takes you to an external page)"
        showExternal
      >
        Donate to the National Police Accountability Project
      </Anchor>
    </Box>
  );
}
