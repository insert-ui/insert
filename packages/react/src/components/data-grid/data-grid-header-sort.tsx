"use client";

import IconArrowDown from "@tabler/icons-react/icons/IconArrowDown";
import IconArrowUp from "@tabler/icons-react/icons/IconArrowUp";
import IconArrowsSort from "@tabler/icons-react/icons/IconArrowsSort";
import type { JSX } from "react";
import { Button, type ButtonProps } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

export type SortDirection = "ascending" | "descending" | "none";

export type DataGridHeaderSortProps = Omit<
  Extract<ButtonProps, { as?: "button" }>,
  "as" | "children" | "direction" | "variant" | "size"
> & {
  direction: SortDirection;
  element?: string;
  i18nAscendingLabel?: string;
  i18nDescendingLabel?: string;
  i18nUnsortedLabel?: string;
};

const icons = { ascending: IconArrowUp, descending: IconArrowDown, none: IconArrowsSort };

export function DataGridHeaderSort({
  direction,
  display,
  element = "DATA_GRID_HEADER_SORT",
  hidden,
  i18nAscendingLabel = "Sort ascending",
  i18nDescendingLabel = "Sort descending",
  i18nUnsortedLabel = "Unsorted",
  ...props
}: DataGridHeaderSortProps): JSX.Element {
  const labels = {
    ascending: i18nAscendingLabel,
    descending: i18nDescendingLabel,
    none: i18nUnsortedLabel,
  };

  return (
    <Button
      data-paste-element={element}
      display={hidden ? "none" : display}
      hidden={hidden}
      size="reset"
      variant="reset"
      {...props}
    >
      <Icon data-paste-element={element + "_ICON"} decorative icon={icons[direction]} />
      <ScreenReaderOnly aria-atomic="true" aria-live="polite">
        {labels[direction]}
      </ScreenReaderOnly>
    </Button>
  );
}
