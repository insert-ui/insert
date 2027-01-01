"use client";

import { useContext, type JSX, type ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { DescriptionId } from "./form-section.tsx";

export type FormSectionDescriptionProps = Omit<BoxProps<"div">, "as" | "children"> & {
  children: ReactNode;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    color: { base: "colorText" },
    fontSize: { base: "fontSize30" },
    lineHeight: { base: "lineHeight20" },
  },
});

export function FormSectionDescription(props: FormSectionDescriptionProps): JSX.Element {
  const id = useContext(DescriptionId);

  return <Root {...props} as="div" id={id ?? props.id} />;
}
