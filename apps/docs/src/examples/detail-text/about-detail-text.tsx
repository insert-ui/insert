import { Box, DetailText } from "@insert-ui/react";

export default function SenderIdentity() {
  return (
    <Box display="flex" flexDirection="column" maxWidth="size30">
      <Box
        alt=""
        as="img"
        display="block"
        minWidth="size0"
        objectFit="contain"
        src="/detail-text/detail-text-image.png"
      />
      <DetailText>
        Your sender identity is the “from” email address your recipients will see in their inbox.
      </DetailText>
    </Box>
  );
}
