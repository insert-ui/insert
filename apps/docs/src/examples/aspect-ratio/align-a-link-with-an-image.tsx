import { Anchor, AspectRatio, Box } from "@insert-ui/react";

export default function AlignALinkWithAnImage() {
  return (
    <Box
      borderColor="colorBorderWeak"
      borderStyle="solid"
      borderWidth="borderWidth10"
      maxWidth="size50"
      padding="space30"
    >
      <AspectRatio ratio="4:3">
        <Box
          alignItems="center"
          display="flex"
          inset={0}
          justifyContent="center"
          position="absolute"
        >
          <Anchor href="https://engage.naacpldf.org/dBCvDTd9IEiXX_jPkmkT_w2">
            Donate to the NAACP Legal Defense Fund
          </Anchor>
        </Box>
      </AspectRatio>
    </Box>
  );
}
