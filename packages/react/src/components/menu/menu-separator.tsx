"use client";

import { mergeRefs } from "react-aria/mergeRefs";
import type { JSX, Ref } from "react";
import { Separator as AriaSeparator } from "react-aria-components/Separator";
import { Separator, type SeparatorProps } from "../separator/index.ts";

export type MenuSeparatorProps = Omit<SeparatorProps, "orientation">;

export function MenuSeparator(props: MenuSeparatorProps): JSX.Element {
  return (
    <AriaSeparator
      render={({ ref, role }) => (
        <Separator
          marginY="space40"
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
