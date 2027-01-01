import type { JSX } from "react";
import type { TextProps } from "../text/index.ts";
import { ListRoot } from "./list.tsx";

export type UnorderedListProps = Omit<TextProps<"ul">, "as">;

export function UnorderedList(props: UnorderedListProps): JSX.Element {
  return <ListRoot {...props} as="ul" listMarker="disc" />;
}
