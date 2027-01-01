import { Box, DetailText } from "@insert-ui/react";

export default function SenderCaption() {
  return (
    <Box as="figure" display="flex" flexDirection="column" margin="space0" maxWidth="size30">
      <Box
        alt=""
        as="img"
        display="block"
        minWidth="size0"
        objectFit="contain"
        src="/detail-text/detail-text-image.png"
      />
      <DetailText as="figcaption">
        Your sender identity is the “from” email address your recipients will see in their inbox.
      </DetailText>
    </Box>
  );
}
