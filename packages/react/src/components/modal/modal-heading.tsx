import type { TextProps } from "../text/index.ts";
import type { JSX } from "react";
import { Heading } from "../heading/index.ts";

export type ModalHeadingProps = Omit<TextProps<"h2">, "as"> & {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

export function ModalHeading({ as = "h2", ...props }: ModalHeadingProps): JSX.Element {
  return (
    <Heading
      as={as}
      marginBottom="space0"
      variant="heading30"
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none" } }}
      {...props}
    />
  );
}
