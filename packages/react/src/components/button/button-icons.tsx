import type { IconProps as TablerIconProps } from "@tabler/icons-react";
import IconArrowRight from "@tabler/icons-react/icons/IconArrowRight";
import IconExternalLink from "@tabler/icons-react/icons/IconExternalLink";
import type { JSX, ReactNode } from "react";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";

function IconFrame({ children }: { children: ReactNode }): JSX.Element {
  return (
    <Box as="span" display="block" flexShrink={0} lineHeight="lineHeight0" size="sizeIcon30">
      {children}
    </Box>
  );
}

function ThinArrow(props: TablerIconProps): JSX.Element {
  return <IconArrowRight {...props} stroke={1.5} />;
}

function ThinExternalLink(props: TablerIconProps): JSX.Element {
  return <IconExternalLink {...props} stroke={1.5} />;
}

export function ArrowIcon({ isMoved }: { isMoved: boolean }): JSX.Element {
  return (
    <Icon
      decorative
      icon={ThinArrow}
      transform={isMoved ? "translateX(4px)" : "translateX(0)"}
      transition="transform 150ms ease-out"
    />
  );
}

export function ExternalLinkIcon({ label }: { label: string | undefined }): JSX.Element {
  return <Icon icon={ThinExternalLink} title={label ?? ""} />;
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
