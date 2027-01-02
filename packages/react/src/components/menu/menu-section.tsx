import type { JSX } from "react";
import { MenuSection as AriaSection } from "react-aria-components/Menu";
import { Box, type BoxProps } from "../box/index.ts";

export type MenuSectionProps<T = object> = Omit<BoxProps<typeof AriaSection<T>>, "as">;

export function MenuSection<T extends object>(props: MenuSectionProps<T>): JSX.Element {
  return <Box {...props} as={AriaSection<T>} />;
}
