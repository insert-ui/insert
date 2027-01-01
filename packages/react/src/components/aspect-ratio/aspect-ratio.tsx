import type { JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type AspectRatioProps = Omit<BoxProps, "as" | "children"> & {
  children: NonNullable<ReactNode>;
  ratio: string;
};

const frameStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    aspectRatio: { base: "var(--insert-aspect-ratio)" },
    position: { base: "relative" },
    width: { base: "[100%]" },
  },
});

const Frame = /* @__PURE__ */ styled(Box<"div">, frameStyles);

const contentStyles = /* @__PURE__ */ cva({
  base: {
    "& > :where(embed, iframe, img, object, video)": {
      boxSizing: "border-box",
      height: "[100%]",
      left: 0,
      objectFit: "contain",
      position: "absolute",
      top: 0,
      width: "[100%]",
    },
    inset: 0,
    position: "absolute",
  },
});

const Content = /* @__PURE__ */ styled(Box<"div">, contentStyles);

export function AspectRatio({ children, ratio, style, ...props }: AspectRatioProps): JSX.Element {
  if (!ratio) {
    throw new Error("[Insert: AspectRatio] Missing 'ratio' prop.");
  }

  if (!/^0*[1-9]\d*:0*[1-9]\d*$/.test(ratio)) {
    throw new Error(
      "[Insert: AspectRatio] Use positive whole numbers for width:height, such as 4:3.",
    );
  }

  const frameStyle = { "--insert-aspect-ratio": ratio.replace(":", " / "), ...style };

  return (
    <Frame {...props} style={frameStyle}>
      <Content>{children}</Content>
    </Frame>
  );
}
