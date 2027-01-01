import { Anchor, Box } from "@insert-ui/react";

export default function SpanishLink() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space40">
      <Anchor
        href="https://www.nlg-npap.org/donate/"
        i18nExternalLinkLabel="(este enlace redirige a una página externa)"
        lang="es"
        showExternal
      >
        Soy enlace externo
      </Anchor>
    </Box>
  );
}
