import type { JSX } from "react";
import type { StyleProps } from "../../styling/style-props.ts";

export type Styled<P> = P & Omit<StyleProps, keyof P> & { hidden?: boolean };

export function Surface({
  className,
  renderRoot,
}: {
  className?: string;
  renderRoot: (classes?: string) => JSX.Element;
}): JSX.Element {
  return renderRoot(className);
}

export const hiddenStyle = {
  '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
} as const;
