import type { JSX } from "react";
import type { TextProps } from "../text/index.ts";
import { ListRoot } from "./list.tsx";

export type OrderedListProps = Omit<TextProps<"ol">, "as">;

export function OrderedList(props: OrderedListProps): JSX.Element {
  return <ListRoot {...props} as="ol" listMarker={props.type ?? "1"} />;
}
