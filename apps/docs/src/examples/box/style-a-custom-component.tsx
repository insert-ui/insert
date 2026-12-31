import { Box } from "@insert-ui/react";
import type { ComponentPropsWithRef } from "react";

function StepsLink(props: ComponentPropsWithRef<"a">) {
  return <a href="#change-styles-at-breakpoints" {...props} />;
}

export default function ProjectNavigation() {
  return (
    <Box as={StepsLink} color="colorTextLink" display="inline-block" padding="space30">
      View project steps
    </Box>
  );
}
