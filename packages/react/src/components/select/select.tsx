"use client";

import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import type { JSX } from "react";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import {
  getInputChevronIconColor,
  InputBox,
  InputChevronWrapper,
  type InputBoxProps,
} from "../input-box/index.ts";
import { SelectElement, type SelectElementProps } from "./select-element.tsx";

export type SelectProps = SelectElementProps & Pick<InputBoxProps, "insertAfter" | "insertBefore">;

export function Select({
  dir,
  disabled,
  display,
  element = "SELECT",
  hasError,
  hidden,
  insertAfter,
  insertBefore,
  multiple,
  size,
  variant = "default",
  ...props
}: SelectProps): JSX.Element {
  return (
    <Box display={hidden ? "none" : (display ?? "contents")}>
      <InputBox
        data-paste-element={element}
        dir={dir}
        disabled={disabled}
        hasError={hasError}
        insertAfter={insertAfter}
        insertBefore={insertBefore}
        variant={variant}
      >
        <Box display="flex" flex="1" minWidth="size0" position="relative">
          <SelectElement
            data-not-selectize="true"
            dir={dir}
            disabled={disabled}
            element={element + "_ELEMENT"}
            hasError={hasError}
            hidden={hidden}
            multiple={multiple}
            outline="none"
            size={multiple ? size : undefined}
            variant={variant}
            {...props}
          />
          {!multiple && (
            <InputChevronWrapper
              data-paste-element={element + "_CHEVRON_WRAPPER"}
              {...{ "&:dir(rtl)": { left: "token(spacings.space30)", right: "auto" } }}
            >
              <Icon
                color={getInputChevronIconColor(variant, disabled)}
                data-paste-element={element + "_ICON"}
                decorative
                icon={IconChevronDown}
              />
            </InputChevronWrapper>
          )}
        </Box>
      </InputBox>
    </Box>
  );
}
