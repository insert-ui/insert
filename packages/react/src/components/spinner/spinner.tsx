import type { JSX } from "react";
import { css } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { IconProps } from "../icon/index.ts";

declare const process: { env: { NODE_ENV?: string } };

type SpinnerFrameProps = Omit<IconProps, "icon" | "title" | "decorative">;

export type SpinnerProps = SpinnerFrameProps & {
  /** Milliseconds before the arc appears. The track is visible immediately. */
  delay?: number;
} & ({ decorative: true; title?: never } | { decorative?: false; title: string });

const FrameBox: (props: Omit<BoxProps, "as" | "ref">) => JSX.Element = Box;

const Frame = /* @__PURE__ */ styled(FrameBox, {
  base: {
    display: { base: "block" },
    flexShrink: { base: 0 },
    lineHeight: { base: "lineHeight0" },
    size: { base: "sizeIcon30" },
  },
});

const circumference = 2 * Math.PI * 45;

const hidden = circumference * 0.9999;

const visible = circumference * 0.2;

export function Spinner({
  as = "span",
  decorative,
  delay = 250,
  title,
  ...props
}: SpinnerProps): JSX.Element {
  if (process.env.NODE_ENV !== "production" && !title?.trim() && !decorative) {
    throw new Error("Spinner needs a translated title or the decorative prop.");
  }

  return (
    <Frame as={as} {...props}>
      <svg
        aria-hidden={decorative}
        display="block"
        height="100%"
        role={decorative ? undefined : "img"}
        viewBox="0 0 100 100"
        width="100%"
      >
        {!decorative && <title>{title}</title>}
        <g fill="transparent" stroke="currentColor" strokeLinecap="round" strokeWidth={8}>
          <circle cx={50} cy={50} opacity={0.25} r={45} />
          <g opacity={delay > 0 ? 0 : 1}>
            {delay > 0 && <set attributeName="opacity" begin={`${delay}ms`} to="1" />}
            <circle
              className={css({
                "@media (prefers-reduced-motion: reduce)": { display: "inline" },
              })}
              cx={50}
              cy={50}
              display="none"
              r={45}
              strokeDasharray={circumference}
              strokeDashoffset={visible}
            />
            <g className={css({ "@media (prefers-reduced-motion: reduce)": { display: "none" } })}>
              <animateTransform
                attributeName="transform"
                dur="4.25s"
                keyTimes="0;0.15;0.5;0.75;1"
                repeatCount="indefinite"
                type="rotate"
                values="0 50 50;0 50 50;45 50 50;45 50 50;360 50 50"
              />
              <circle
                cx={50}
                cy={50}
                r={45}
                strokeDasharray={circumference}
                strokeDashoffset={hidden}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  dur="4.25s"
                  keyTimes="0;0.15;0.5;0.75;1"
                  repeatCount="indefinite"
                  values={[hidden, hidden, visible, visible, hidden].join(";")}
                />
                <animateTransform
                  attributeName="transform"
                  calcMode="spline"
                  dur="1.5s"
                  keySplines="0.42 0 0.58 1"
                  keyTimes="0;1"
                  repeatCount="indefinite"
                  type="rotate"
                  values="0 50 50;360 50 50"
                />
              </circle>
            </g>
          </g>
        </g>
      </svg>
    </Frame>
  );
}
