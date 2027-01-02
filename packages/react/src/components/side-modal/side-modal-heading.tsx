import type { JSX, ReactNode } from "react";
import { Heading } from "../heading/index.ts";
import type { TextProps } from "../text/index.ts";

export type SideModalHeadingProps = Omit<TextProps<"h2">, "as" | "children"> & {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: NonNullable<ReactNode>;
  element?: string;
};

export function SideModalHeading({
  as = "h2",
  element = "SIDE_MODAL_HEADING",
  ...props
}: SideModalHeadingProps): JSX.Element {
  return (
    <Heading
      as={as}
      marginBottom="space0"
      variant="heading30"
      {...props}
      data-paste-element={element}
      display={props.hidden === true ? "none" : props.display}
    />
  );
}
