import type {
  ConditionalValue,
  NestedStyles,
  SystemStyleObject,
} from "../../styled-system/types/system.d.ts";
import type { SpacingToken, Theme } from "../tokens/types.ts";
import type { categories } from "./contract.ts";

type TokenFor<K extends keyof typeof categories> = K extends
  | `padding${string}`
  | "gap"
  | `${string}Gap`
  ? Exclude<SpacingToken, `spaceNegative${string}`>
  : keyof Theme[(typeof categories)[K]];

export type StyleProps = {
  [K in keyof SystemStyleObject as Exclude<K, "baseInsertSize">]?: K extends keyof typeof categories
    ? ConditionalValue<TokenFor<K>>
    : K extends keyof NestedStyles
      ? StyleProps
      : SystemStyleObject[K];
};
