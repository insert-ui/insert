import type {
  ConditionalValue,
  NestedStyles,
  SystemStyleObject,
} from "../../styled-system/types/system.d.ts";
import type { SpacingToken, Theme } from "../tokens/types.ts";
import type { categories, shorthands } from "./contract.ts";

type TokenFor<K extends keyof typeof categories> = K extends
  | `padding${string}`
  | "gap"
  | `${string}Gap`
  ? Exclude<SpacingToken, `spaceNegative${string}`>
  : keyof Theme[(typeof categories)[K]];

type FullName<K> = K extends keyof typeof shorthands ? (typeof shorthands)[K] : K;

type StyleValue<K extends keyof SystemStyleObject> = K extends keyof typeof categories
  ? ConditionalValue<TokenFor<K>>
  : K extends keyof NestedStyles
    ? StyleProps
    : SystemStyleObject[K];

export type StyleProps = {
  [K in keyof SystemStyleObject as Exclude<K, "baseInsertSize">]?: StyleValue<FullName<K>>;
};
