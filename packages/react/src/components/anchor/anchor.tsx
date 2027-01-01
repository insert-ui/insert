import IconExternalLink from "@tabler/icons-react/icons/IconExternalLink";
import type { JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { secureExternalLink } from "./external-link.ts";

export type AnchorTabIndexes = 0 | -1;

export type AnchorTargets = "_self" | "_blank" | "_parent" | "_top";

export type AnchorVariants = "default" | "inverse";

type ExternalIndicator =
  | { i18nExternalLinkLabel: string; showExternal: boolean }
  | { i18nExternalLinkLabel?: never; showExternal?: false };

export type AnchorProps = ExternalIndicator &
  Omit<BoxProps<"a">, "as" | "children" | "href" | "tabIndex" | "target"> & {
    children: NonNullable<ReactNode>;
    href: string;
    tabIndex?: AnchorTabIndexes;
    target?: AnchorTargets;
    variant?: AnchorVariants;
  };

const anchorStyles = /* @__PURE__ */ cva({
  base: {
    _active: { textDecoration: "none" },
    _focus: { borderRadius: "borderRadius20", outline: "2px solid transparent" },
    _hover: { textDecoration: "none" },
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    textDecoration: "underline",
  },
  variants: {
    variant: {
      default: {
        _active: { color: "colorTextLinkStrongest" },
        _focus: { boxShadow: "shadowFocus" },
        _hover: { color: "colorTextLinkStronger" },
        color: "colorTextLink",
      },
      inverse: {
        _focus: { boxShadow: "shadowFocusInverse" },
        color: "colorTextInverse",
      },
    },
  },
});

const Link = /* @__PURE__ */ styled(Box<"a">, anchorStyles);

export function Anchor({
  children,
  href,
  i18nExternalLinkLabel,
  showExternal,
  variant = "default",
  ...props
}: AnchorProps): JSX.Element {
  return (
    <Link {...secureExternalLink(href)} {...props} as="a" href={href} variant={variant}>
      {children}
      {showExternal && <Icon icon={IconExternalLink} title={i18nExternalLinkLabel} />}
    </Link>
  );
}
