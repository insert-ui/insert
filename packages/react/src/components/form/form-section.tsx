"use client";

import { createContext, useId, type JSX, type ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type FormSectionProps = Omit<BoxProps<"fieldset">, "as" | "children"> & {
  children: ReactNode;
};

export const DescriptionId = createContext<string | undefined>(undefined);

const Root = /* @__PURE__ */ styled(Box<"fieldset">, {
  base: {
    _first: { marginTop: "space0" },
    _last: { marginBottom: "space0" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    border: { base: "none" },
    display: { base: "flex" },
    flexDirection: { base: "column" },
    marginBottom: { base: "space20" },
    marginInline: { base: "space0" },
    marginTop: { base: "space20" },
    minWidth: { base: "size0" },
    padding: { base: "space0" },
    rowGap: { base: "space80" },
  },
});

export function FormSection({ id, ...props }: FormSectionProps): JSX.Element {
  const generatedId = useId();
  const sectionId = id ?? generatedId;
  const descriptionId = sectionId + "-section-description";

  return (
    <DescriptionId value={descriptionId}>
      <Root aria-describedby={descriptionId} id={sectionId} {...props} as="fieldset" />
    </DescriptionId>
  );
}
