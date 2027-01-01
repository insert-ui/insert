import { Anchor, Box } from "@insert-ui/react";
import closeLink from "./close-link.png";

export default function NavigationAndActions() {
  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gap="space30"
      justifyItems="start"
      padding="space40"
    >
      <Anchor href="#api">Go to API documentation</Anchor>
      <Box
        alt="A dialog with Close styled as an underlined link"
        as="img"
        htmlWidth="100%"
        maxWidth="size30"
        src={closeLink}
      />
    </Box>
  );
}
