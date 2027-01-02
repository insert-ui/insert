import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatComposerAttachmentGroupProps = Omit<BoxProps, "as" | "columns"> & {
  columns?: number | ReadonlyArray<number | null>;
  element?: string;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "grid" },
    gap: { base: "space40" },
    gridColumn: { base: "1 / -1" },
    gridRow: { base: "3" },
    gridTemplateColumns: {
      base: "repeat(var(--columns-base), minmax(0, 1fr))",
      lg: "repeat(var(--columns-lg), minmax(0, 1fr))",
      md: "repeat(var(--columns-md), minmax(0, 1fr))",
      sm: "repeat(var(--columns-sm), minmax(0, 1fr))",
    },
    marginTop: { base: "space50" },
    paddingBottom: { base: "space30" },
    paddingX: { base: "space10" },
  },
});

export function ChatComposerAttachmentGroup({
  columns = 2,
  element = "CHAT_COMPOSER_ATTACHMENT_GROUP",
  style,
  ...props
}: ChatComposerAttachmentGroupProps): JSX.Element {
  const [base, sm, md, lg] = [columns].flat();

  const layout = {
    "--columns-base": base ?? 2,
    "--columns-lg": lg ?? md ?? sm ?? base ?? 2,
    "--columns-md": md ?? sm ?? base ?? 2,
    "--columns-sm": sm ?? base ?? 2,
    ...style,
  };

  return <Root {...props} data-paste-element={element} role="group" style={layout} />;
}
