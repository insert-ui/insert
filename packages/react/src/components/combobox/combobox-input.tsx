"use client";

import { type JSX, useContext, useRef } from "react";
import { useObjectRef } from "react-aria/useObjectRef";
import { ComboBoxStateContext } from "react-aria-components/ComboBox";
import { Group } from "react-aria-components/Group";
import { ListBoxContext, ListStateContext } from "react-aria-components/ListBox";
import { Box } from "../box/index.ts";
import { InputBox, type InputBoxProps } from "../input-box/index.ts";
import { InputElement, type InputElementProps } from "../input/index.ts";
import { FormPill, FormPillGroup } from "../form-pill-group/index.ts";
import { FieldContext } from "./combobox.tsx";

export type ComboboxInputProps = Omit<
  InputElementProps,
  "type" | "disabled" | "readOnly" | "hasError" | "value" | "defaultValue"
> &
  Pick<InputBoxProps, "insertBefore" | "insertAfter"> & {
    pills?: {
      i18nKeyboardControls: string;
      i18nSelectedItemsLabel: string;
      maxHeight?: InputBoxProps["maxHeight"];
    };
  };

export function ComboboxInput({
  hidden,
  insertAfter,
  insertBefore,
  onKeyDown,
  pills,
  ref,
  variant,
  ...props
}: ComboboxInputProps): JSX.Element | null {
  const state = useContext(ComboBoxStateContext);
  const field = useContext(FieldContext);
  const input = useObjectRef(ref);
  const last = useRef<HTMLDivElement>(null);

  if (!state || !field || hidden) {
    return null;
  }

  const { isDisabled, isInvalid, isReadOnly } = field;
  const locked = isDisabled || isReadOnly;
  const items = state.selectedItems;

  function dismiss(key: string | number) {
    if (!state || !Array.isArray(state.value)) {
      return;
    }

    if (items.length === 1) {
      input.current?.focus();
    }

    state.setValue(state.value.filter((selected) => selected !== key));
  }

  return (
    <Group>
      <InputBox
        disabled={isDisabled}
        hasError={isInvalid}
        insertAfter={insertAfter}
        insertBefore={insertBefore}
        readOnly={isReadOnly}
        variant={variant}
      >
        <Box flexGrow={1} minWidth="size0">
          {pills && Array.isArray(state.value) && items.length > 0 && (
            <ListBoxContext value={null}>
              <ListStateContext value={null}>
                <FormPillGroup
                  aria-label={pills.i18nSelectedItemsLabel}
                  disabledKeys={locked ? items.map((item) => item.key) : []}
                  i18nKeyboardControls={pills.i18nKeyboardControls}
                  maxHeight={pills.maxHeight}
                  overflowY="auto"
                  padding="space30"
                >
                  {items.map((item, index) => (
                    <FormPill
                      id={item.key}
                      key={item.key}
                      onDismiss={locked ? undefined : () => dismiss(item.key)}
                      ref={index === items.length - 1 ? last : undefined}
                      textValue={item.textValue}
                    >
                      {item.textValue}
                    </FormPill>
                  ))}
                </FormPillGroup>
              </ListStateContext>
            </ListBoxContext>
          )}
          <InputElement
            outline="none"
            {...props}
            onKeyDown={(event) => {
              onKeyDown?.(event);

              if (
                !locked &&
                !event.defaultPrevented &&
                !event.nativeEvent.isComposing &&
                event.key === "ArrowLeft" &&
                !event.currentTarget.value &&
                last.current
              ) {
                event.preventDefault();
                last.current.focus();
              }
            }}
            ref={input}
            variant={variant}
          />
        </Box>
      </InputBox>
    </Group>
  );
}
