"use client";

import { type JSX, useContext } from "react";
import { Heading, type HeadingProps } from "../heading/index.ts";
import { PageHeaderSize } from "./page-header.tsx";
import { textLayout } from "./text-layout.ts";

type OptionalHeadingProps<T> = T extends { as: string }
  ? Omit<T, "variant" | "as"> & (T["as"] extends "h1" ? { as?: "h1" } : Pick<T, "as">)
  : never;

export type PageHeaderHeadingProps = OptionalHeadingProps<HeadingProps> & {
  element?: string;
  variant?: HeadingProps["variant"];
};

export function PageHeaderHeading({
  alignSelf,
  element = "PAGE_HEADER_HEADING",
  gridArea,
  marginBottom,
  maxW,
  maxWidth,
  mb,
  overflowWrap,
  variant,
  ...props
}: PageHeaderHeadingProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return (
    <Heading
      as="h1"
      data-element={element}
      variant={variant ?? (size === "compact" ? "heading30" : "heading10")}
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none" } }}
      {...textLayout("heading", {
        alignSelf,
        gridArea,
        marginBottom: marginBottom ?? mb,
        maxWidth: maxWidth ?? maxW,
        overflowWrap,
      })}
      {...props}
    />
  );
}
