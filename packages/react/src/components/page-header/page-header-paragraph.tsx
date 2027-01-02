"use client";

import { type JSX, useContext } from "react";
import { Paragraph, type ParagraphProps } from "../paragraph/index.ts";
import { PageHeaderSize } from "./page-header.tsx";
import { textSpacing } from "./text-spacing.ts";

export type PageHeaderParagraphProps = ParagraphProps & { element?: string };

export function PageHeaderParagraph({
  element = "PAGE_HEADER_PARAGRAPH",
  marginBottom,
  marginTop,
  maxW,
  maxWidth,
  mb,
  mt,
  ...props
}: PageHeaderParagraphProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return (
    <Paragraph
      data-element={element}
      gridArea="paragraph"
      overflowWrap="anywhere"
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none" } }}
      {...textSpacing(
        {
          marginBottom: marginBottom ?? mb,
          marginTop: marginTop ?? mt,
          maxWidth: maxWidth ?? maxW,
        },
        size === "compact" ? "space40" : "space70",
      )}
      {...props}
    />
  );
}
