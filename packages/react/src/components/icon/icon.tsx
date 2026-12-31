import type { Icon as TablerIcon } from "@tabler/icons-react";
import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { ConditionalValue } from "../../../styled-system/types/system.d.ts";
import type { SizingToken } from "../../tokens/types.ts";
import type { BoxProps } from "../box/index.ts";

declare const process: { env: { NODE_ENV?: string } };

type Meaning =
  | {
      /** Hide the icon from screen readers when nearby text gives the same information. */
      decorative: true;
      title?: never;
    }
  | {
      decorative?: false;
      /** Tells screen reader users what the icon means. Translate it in the app. */
      title: string;
    };

export type IconProps = Meaning &
  Omit<BoxProps<"span">, "as" | "children" | "size" | "title"> & {
    as?: keyof HTMLElementTagNameMap & keyof JSX.IntrinsicElements;
    /** A Tabler icon, such as `IconPlus`. */
    icon: TablerIcon;
    size?: ConditionalValue<Extract<SizingToken, `sizeIcon${string}`>>;
  };

const Frame = /* @__PURE__ */ styled("span", {
  base: {
    alignItems: { base: "center" },
    boxSizing: { base: "border-box" },
    display: { base: "inline-flex" },
    flexShrink: { base: 0 },
    justifyContent: { base: "center" },
    lineHeight: { base: "lineHeight0" },
    size: { base: "sizeIcon30" },
    verticalAlign: { base: "middle" },
  },
});

export function Icon({ decorative, icon: Drawing, title, ...props }: IconProps): JSX.Element {
  if (process.env.NODE_ENV !== "production" && !title?.trim() && !decorative) {
    throw new Error("Icon needs a translated title or the decorative prop.");
  }

  return (
    <Frame {...props}>
      {decorative ? (
        <Drawing aria-hidden size="100%" />
      ) : (
        <Drawing role="img" size="100%" title={title} />
      )}
    </Frame>
  );
}

Icon.displayName = "Icon";
