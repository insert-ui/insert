"use client";

import { createContext, type ComponentPropsWithRef, type JSX, useState } from "react";
import { Disclosure as AriaDisclosure } from "react-aria-components/Disclosure";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DisclosureVariants = "default" | "contained";

type RootProps = ComponentPropsWithRef<typeof AriaDisclosure>;

export type DisclosureProps = Omit<
  BoxProps<typeof AriaDisclosure>,
  "as" | "className" | "children"
> & {
  children: NonNullable<RootProps["children"]>;
  className?: RootProps["className"];
  element?: string;
  variant?: DisclosureVariants;
};

export const DisclosureAppearance = createContext({
  contained: false,
  hovered: false,
  setHovered: (_hovered: boolean) => {},
});

function Surface({
  className,
  rootClassName,
  ...props
}: Omit<RootProps, "className"> & {
  className?: string;
  rootClassName?: RootProps["className"];
}): JSX.Element {
  return (
    <AriaDisclosure
      {...props}
      className={composeRenderProps(rootClassName, (name) => cx(className, name))}
    />
  );
}

const Root = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none!" } },
  variants: {
    summary: {
      true: {
        display: { base: "flex" },
        flexDirection: { base: "column" },
        rowGap: { base: "space40" },
      },
    },
  },
});

export function Disclosure(props: DisclosureProps): JSX.Element {
  return <DisclosureRoot {...props} summary={false} />;
}

export function DisclosureRoot({
  className,
  element = "DISCLOSURE",
  summary,
  variant = "default",
  ...props
}: DisclosureProps & { summary: boolean }): JSX.Element {
  const [hovered, setHovered] = useState(false);

  return (
    <DisclosureAppearance value={{ contained: variant === "contained", hovered, setHovered }}>
      <Root
        {...props}
        as={Surface}
        data-paste-element={element}
        rootClassName={className}
        summary={summary}
      />
    </DisclosureAppearance>
  );
}
