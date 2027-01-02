import type { JSX, ReactNode } from "react";
import { Box } from "../box/index.ts";
import { PaginationButton, type PaginationButtonProps } from "./pagination-button.tsx";

export type PaginationNumberProps = PaginationButtonProps & {
  children: ReactNode;
  element?: string;
  isCurrent?: boolean;
  label: string;
};

export function PaginationNumber({
  children,
  element = "PAGINATION_NUMBER",
  isCurrent,
  label,
  ...props
}: PaginationNumberProps): JSX.Element {
  return (
    <PaginationButton
      {...props}
      aria-current={isCurrent}
      aria-label={label}
      current={isCurrent ?? false}
      data-paste-element={element}
      kind="number"
    >
      <Box
        aria-hidden
        as="span"
        data-paste-element={element + "_TEXT"}
        fontWeight="fontWeightMedium"
      >
        {children}
      </Box>
    </PaginationButton>
  );
}
