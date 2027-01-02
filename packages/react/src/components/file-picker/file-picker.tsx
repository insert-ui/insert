"use client";

import { cloneElement, type JSX, type ReactElement, useId, useState } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Text } from "../text/index.ts";
import type { FilePickerButtonProps } from "./file-picker-button.tsx";

export type FilePickerProps = Omit<
  BoxProps<"input">,
  "as" | "children" | "type" | "value" | "defaultValue"
> & {
  children: ReactElement<FilePickerButtonProps>;
  element?: string;
  i18nNoSelectionText: string;
};

const NativeInput = /* @__PURE__ */ styled(Box<"input">, {
  base: { height: "[100%]", inset: "0", opacity: 0, position: "absolute", width: "[100%]" },
});

function Field({
  "aria-describedby": describedBy,
  children,
  className,
  disabled = false,
  element = "FILEPICKER",
  hidden,
  i18nNoSelectionText,
  id,
  onChange,
  ref,
  required = false,
  style,
  ...props
}: FilePickerProps): JSX.Element {
  const inputId = useId();
  const textId = useId();
  const [names, setNames] = useState("");

  function showSelection(input: HTMLInputElement) {
    setNames(Array.from(input.files ?? [], (file) => file.name).join(", "));
  }

  function trackSelection(input: HTMLInputElement | null) {
    if (!input) {
      return;
    }

    // A user can choose a file before React hydrates the field.
    showSelection(input);

    const form = input.form;

    const reset = () => {
      requestAnimationFrame(() => showSelection(input));
    };

    form?.addEventListener("reset", reset);

    return () => form?.removeEventListener("reset", reset);
  }

  return (
    <label
      className={className}
      data-paste-element={element}
      hidden={hidden}
      htmlFor={id ?? inputId}
      style={style}
    >
      <NativeInput
        {...props}
        aria-describedby={describedBy ? describedBy + " " + textId : textId}
        aria-disabled={disabled}
        aria-required={required}
        as="input"
        cursor={disabled ? "not-allowed" : "pointer"}
        disabled={disabled}
        hidden={hidden}
        id={id ?? inputId}
        onChange={(event) => {
          onChange?.(event);
          showSelection(event.currentTarget);
        }}
        ref={mergeRefs(ref, trackSelection)}
        required={required}
        type="file"
      />
      {cloneElement(children, {
        "aria-disabled": disabled,
        element: children.props.element ?? element + "_BUTTON",
      })}
      <Text
        aria-hidden="true"
        as="span"
        color={disabled ? "colorTextWeaker" : names ? "colorText" : "colorTextWeak"}
        data-paste-element={element + "_TEXT"}
        fontStyle={names ? "normal" : "italic"}
        fontWeight={names ? "fontWeightMedium" : "fontWeightNormal"}
        id={textId}
        overflowWrap="anywhere"
        paddingX="space30"
      >
        {names || i18nNoSelectionText}
      </Text>
    </label>
  );
}

const Root = /* @__PURE__ */ styled(Box<typeof Field>, {
  base: {
    _focusWithin: { boxShadow: "shadowFocus", outline: "2px solid transparent" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    borderRadius: "borderRadius40",
    display: { base: "flex" },
    flexWrap: "wrap",
    padding: "space20",
    position: "relative",
    width: "[100%]",
  },
});

export function FilePicker(props: FilePickerProps): JSX.Element {
  return (
    <Root
      as={Field}
      backgroundColor={props.disabled ? "colorBackground" : "colorBackgroundBody"}
      boxShadow={props.disabled ? "shadowBorderWeaker" : "shadowBorder"}
      {...props}
    />
  );
}
