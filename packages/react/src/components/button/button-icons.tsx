// Adapted from Twilio Paste 080ab853ecbe94008f8337c68d917d4e1f637d85. See tokens/LICENSE.
import { useId, type JSX, type ReactNode } from "react";
import { Box } from "../box/index.ts";

function IconFrame({ children }: { children: ReactNode }): JSX.Element {
  return (
    <Box as="span" display="block" flexShrink={0} lineHeight="lineHeight0" size="sizeIcon30">
      {children}
    </Box>
  );
}

export function ArrowIcon({ isMoved }: { isMoved: boolean }): JSX.Element {
  return (
    <Box
      as="span"
      display="block"
      transform={isMoved ? "translateX(4px)" : "translateX(0)"}
      transition="transform 150ms ease-out"
    >
      <IconFrame>
        <svg aria-hidden height="100%" viewBox="0 0 20 20" width="100%">
          <path
            d="M14.991 9.91l.007.05v.08l-.01.07-.01.029a.489.489 0 01-.205.272l-3.832 3.444a.596.596 0 01-.78 0 .459.459 0 01-.063-.632l.063-.069 2.957-2.659H5.513A.504.504 0 015 10a.5.5 0 01.42-.488l.093-.008h7.604l-2.956-2.658a.459.459 0 01-.063-.632l.063-.069a.598.598 0 01.704-.057l.076.057 3.832 3.444c.098.064.172.16.206.272l.012.049z"
            fill="currentColor"
            fillRule="evenodd"
          />
        </svg>
      </IconFrame>
    </Box>
  );
}

export function ExternalLinkIcon({ label }: { label: string | undefined }): JSX.Element {
  const titleId = useId();

  return (
    <IconFrame>
      <svg aria-labelledby={titleId} height="100%" role="img" viewBox="0 0 20 20" width="100%">
        <title id={titleId}>{label}</title>
        <path
          d="M8.4 4.5a.5.5 0 01.5.5v.1a.5.5 0 01-.5.5H5.6v8.8h8.8v-2.8a.5.5 0 01.41-.492l.09-.008h.1a.5.5 0 01.492.41l.008.09V15a.5.5 0 01-.41.492L15 15.5H5a.5.5 0 01-.492-.41L4.5 15V5a.5.5 0 01.41-.492L5 4.5h3.4zm6.6 0a.5.5 0 01.5.5v.1l-.001.01.001 3.29a.5.5 0 01-.5.5h-.1a.5.5 0 01-.5-.5l-.001-1.935-3.967 3.967a.611.611 0 01-.78.07l-.084-.07a.611.611 0 01-.07-.78l.07-.084L13.534 5.6H11.6a.5.5 0 01-.5-.5V5a.5.5 0 01.5-.5H15z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    </IconFrame>
  );
}

const circumference = 2 * Math.PI * 45;

const hidden = circumference * 0.9999;

const visible = circumference * 0.2;

export function Spinner(): JSX.Element {
  return (
    <IconFrame>
      <svg aria-hidden display="block" height="100%" viewBox="0 0 100 100" width="100%">
        <g fill="transparent" stroke="currentColor" strokeLinecap="round" strokeWidth={8}>
          <circle cx={50} cy={50} opacity={0.25} r={45} />
          <g>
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
      </svg>
    </IconFrame>
  );
}
