"use client";

import { mergeRefs } from "react-aria/mergeRefs";
import type { JSX, Ref } from "react";
import { Separator as AriaSeparator } from "react-aria-components/Separator";
import { css } from "../../../styled-system/css/index.js";
import { Separator, type SeparatorProps } from "../separator/index.ts";

export type MenuSeparatorProps = Omit<SeparatorProps, "orientation">;

export function MenuSeparator({ marginY, ...props }: MenuSeparatorProps): JSX.Element {
  const { marginBlock } = css.raw({ marginBlock: { base: "space40" } }, { marginBlock: marginY });

  return (
    <AriaSeparator
      render={({ ref, role }) => (
        <Separator
          // SAFETY: Both merged margins use checked Insert spacing values.
          marginY={marginBlock as MenuSeparatorProps["marginY"]}
          role={role}
          {...props}
          orientation="horizontal"
          // SAFETY: A horizontal React Aria separator renders an hr.
          ref={mergeRefs(ref as Ref<HTMLHRElement>, props.ref)}
        />
      )}
    />
  );
}
