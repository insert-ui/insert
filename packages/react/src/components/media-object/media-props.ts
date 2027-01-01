import type { ReactNode } from "react";
import type { Target } from "../../styling/primitive.ts";
import type { BoxProps } from "../box/index.ts";

export type MediaTag = Extract<Target, string>;

export type MediaProps<C extends MediaTag> = {
  children: NonNullable<ReactNode>;
} & (C extends "span" ? Omit<BoxProps<C>, "as"> & { as?: C } : BoxProps<C> & { as: C });
