import { Box, Button } from "@insert-ui/react";

export default function DocumentationLinks() {
  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
      <Button as="a" href="#submit-a-form" variant="primary">
        Submit a form
      </Button>
      <Button
        as="a"
        href="https://react.dev/"
        i18nExternalLinkLabel="(opens an external page)"
        variant="secondary"
      >
        Learn React
      </Button>
      <Button
        as="a"
        href="https://es.react.dev/"
        i18nExternalLinkLabel="(abre una página externa)"
        lang="es"
        variant="primary"
      >
        Aprende React
      </Button>
    </Box>
  );
}
