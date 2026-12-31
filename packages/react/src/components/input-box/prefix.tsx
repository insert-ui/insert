import type { JSX } from "react";
import { Affix, type AffixProps } from "./affix.tsx";

export type PrefixProps = AffixProps;

export function Prefix({ disabled, variant = "default", ...props }: PrefixProps): JSX.Element {
  return <Affix {...props} side="before" variant={disabled ? "disabled" : variant} />;
}
