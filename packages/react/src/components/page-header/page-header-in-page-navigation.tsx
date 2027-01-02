import type { JSX } from "react";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderInPageNavigationProps = PartProps;

export function PageHeaderInPageNavigation({
  element = "PAGE_HEADER_IN_PAGE_NAVIGATION",
  ...props
}: PageHeaderInPageNavigationProps): JSX.Element {
  return <Part data-element={element} {...props} />;
}
