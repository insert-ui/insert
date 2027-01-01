import { Anchor, Box, isExternalUrl } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Anchor" });

export const Default = meta.story({
  render: () => (
    <Anchor href="https://insert-ui.dev/anchor#components" target="_self">
      Go to Insert components
    </Anchor>
  ),
});

export const Inverse = meta.story({
  render: () => (
    <Box backgroundColor="colorBackgroundBodyInverse" padding="space60">
      <Anchor href="https://insert-ui.dev/anchor#components" target="_self" variant="inverse">
        Go to Insert components
      </Anchor>
    </Box>
  ),
});

const donationUrl = "https://www.nlg-npap.org/donate/";

export const External = meta.story({
  render: () => (
    <Box lang="es">
      <Anchor
        href={donationUrl}
        i18nExternalLinkLabel="(este enlace redirige a una página externa)"
        showExternal={isExternalUrl(donationUrl)}
      >
        Soy enlace externo
      </Anchor>
      <h2>
        <Anchor
          href={donationUrl}
          i18nExternalLinkLabel="(este enlace redirige a una página externa)"
          showExternal={isExternalUrl(donationUrl)}
        >
          Donaciones
        </Anchor>
      </h2>
    </Box>
  ),
});

export const Overrides = meta.story({
  render: () => (
    <Anchor
      _hover={{ color: "colorTextLinkStrong" }}
      color="colorText"
      fontWeight="fontWeightBold"
      href="https://insert-ui.dev/button"
      rel="help"
      target="_self"
    >
      Read the Button guide
    </Anchor>
  ),
});
