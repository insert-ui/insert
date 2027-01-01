import { Anchor, Flex, Truncate } from "@insert-ui/react";

const label = "Referencia de la propiedad text-overflow en CSS";

export default function Example() {
  return (
    <Flex lang="es" maxWidth="size30">
      <Anchor
        alignItems="center"
        display="inline-flex"
        href="https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/text-overflow"
        i18nExternalLinkLabel="(enlace externo)"
        minWidth="size0"
        showExternal
      >
        <Truncate title={label}>{label}</Truncate>
      </Anchor>
    </Flex>
  );
}
