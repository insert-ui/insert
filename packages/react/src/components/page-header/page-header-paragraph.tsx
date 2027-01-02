"use client";

import { type JSX, useContext } from "react";
import { Paragraph, type ParagraphProps } from "../paragraph/index.ts";
import { PageHeaderSize } from "./page-header.tsx";
import { textLayout } from "./text-layout.ts";

export type PageHeaderParagraphProps = ParagraphProps & { element?: string };

export function PageHeaderParagraph({
  element = "PAGE_HEADER_PARAGRAPH",
  gridArea,
  marginBottom,
  marginTop,
  maxW,
  maxWidth,
  mb,
  mt,
  overflowWrap,
  ...props
}: PageHeaderParagraphProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return (
    <Paragraph
      data-element={element}
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none" } }}
      {...textLayout(size === "compact" ? "compactParagraph" : "paragraph", {
        gridArea,
        marginBottom: marginBottom ?? mb,
        marginTop: marginTop ?? mt,
        maxWidth: maxWidth ?? maxW,
        overflowWrap,
      })}
      {...props}
    />
  );
}
