import { Button } from "@insert-ui/react";

export default function SpanishLink() {
  return (
    <Button
      as="a"
      href="https://nationalpoliceaccountability.org/ways-to-give/"
      i18nExternalLinkLabel="(este enlace redirige a una página externa)"
      justifySelf="start"
      lang="es"
      variant="primary"
    >
      Soy enlace externo
    </Button>
  );
}
