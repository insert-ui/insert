import { SkeletonLoader, Text } from "@insert-ui/react";
import { useState } from "react";

export default function ReplaceContentWhileItLoads() {
  const [loaded] = useState(false);

  return loaded ? <Text as="span">Single line of text</Text> : <SkeletonLoader width="size10" />;
}
