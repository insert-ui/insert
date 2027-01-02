import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type PaginationEllipsisProps = Omit<TextProps<"span">, "as" | "children"> & {
  element?: string;
  label: string;
};

const Mark = /* @__PURE__ */ styled(Text<"span">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "inline-block" },
    fontWeight: { base: "fontWeightMedium" },
    paddingBlock: { base: "space20" },
    paddingInline: { base: "space30" },
  },
});

export function PaginationEllipsis({
  element = "PAGINATION_ELLIPSIS",
  label,
  ...props
}: PaginationEllipsisProps): JSX.Element {
  return (
    <Mark {...props} aria-label={label} as="span" data-paste-element={element} role="img">
      …
    </Mark>
  );
}
