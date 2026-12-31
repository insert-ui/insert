import type { JSX } from "react";
import { Affix, type AffixProps } from "./affix.tsx";

export type SuffixProps = AffixProps;

export function Suffix({ disabled, variant = "default", ...props }: SuffixProps): JSX.Element {
  return <Affix {...props} side="after" variant={disabled ? "disabled" : variant} />;
}
