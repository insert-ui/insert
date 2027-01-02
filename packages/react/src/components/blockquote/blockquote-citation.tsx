"use client";

import IconExternalLink from "@tabler/icons-react/icons/IconExternalLink";
import { type JSX, type ReactNode, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Anchor, isExternalUrl } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { BlockquoteUrl } from "./blockquote.tsx";

export type BlockquoteCitationProps = Omit<BoxProps<"p">, "as" | "children"> & {
  author: string;
  i18nExternalLinkLabel?: string;
  source?: string;
};

const Citation = /* @__PURE__ */ styled(Box<"p">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    marginBottom: { base: "space0" },
    marginTop: { base: "space30" },
  },
});

export function BlockquoteCitation({
  author,
  i18nExternalLinkLabel,
  source,
  ...props
}: BlockquoteCitationProps): JSX.Element {
  const url = useContext(BlockquoteUrl);
  let title: ReactNode = source;

  if (source && url) {
    const external = isExternalUrl(url);

    title = i18nExternalLinkLabel ? (
      <Anchor href={url} i18nExternalLinkLabel={i18nExternalLinkLabel} showExternal={external}>
        {source}
      </Anchor>
    ) : (
      <Anchor href={url}>
        {source}
        {external && <Icon decorative icon={IconExternalLink} />}
      </Anchor>
    );
  }

  return (
    <Citation {...props} as="p">
      —{" "}
      <Box as="span" fontWeight="fontWeightSemibold">
        {author}
      </Box>
      {source && (
        <>
          {", "}
          <Box as="cite" fontStyle="normal">
            {title}
          </Box>
        </>
      )}
    </Citation>
  );
}
