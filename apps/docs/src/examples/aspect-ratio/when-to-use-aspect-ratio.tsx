import { AspectRatio, Box } from "@insert-ui/react";

export default function WhenToUseAspectRatio() {
  return (
    <Box
      borderColor="colorBorderWeak"
      borderStyle="solid"
      borderWidth="borderWidth10"
      maxWidth="size60"
      padding="space30"
    >
      <AspectRatio ratio="16:9">
        <iframe
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          frameBorder="0"
          height="315"
          src="https://www.youtube.com/embed/UBFDdTIYZ6Q"
          title="James Baldwin on progress, responsive example"
          width="560"
        />
      </AspectRatio>
    </Box>
  );
}
