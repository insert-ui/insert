import type { IconProps as TablerIconProps } from "@tabler/icons-react";
import IconArrowRight from "@tabler/icons-react/icons/IconArrowRight";
import IconExternalLink from "@tabler/icons-react/icons/IconExternalLink";
import type { JSX } from "react";
import { Icon } from "../icon/index.ts";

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
