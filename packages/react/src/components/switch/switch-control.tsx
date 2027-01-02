import IconCheck from "@tabler/icons-react/icons/IconCheck";
import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import type { SwitchProps } from "./switch.tsx";

const Track = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      transition: "background-color .2s ease-in-out",
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    borderRadius: "borderRadiusPill",
    borderStyle: "solid",
    borderWidth: "borderWidth10",
    display: "inline-flex",
    flexShrink: 0,
    height: "[1.125rem]",
    "label:has(input:focus-visible) &": {
      boxShadow: "shadowFocus",
      outline: "2px solid token(borderColors.colorBorderPrimaryStrong)",
      outlineOffset: "2px",
    },
    marginTop: "space10",
    paddingInline: "space10",
    width: "[1.875rem]",
  },
});

const Knob = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      transition: "inset-inline-start .2s ease-in-out",
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    backgroundColor: "colorBackgroundBody",
    borderRadius: "borderRadiusCircle",
    borderStyle: "solid",
    borderWidth: "borderWidth10",
    display: "flex",
    justifyContent: "center",
    position: "relative",
    size: "sizeBase30",
  },
});

interface Props extends Pick<SwitchProps, "controlProps" | "knobProps"> {
  disabled: boolean;
  element: string;
  hovered: boolean;
  invalid: boolean;
  pressed: boolean;
  selected: boolean;
}

export function SwitchControl({
  controlProps,
  disabled,
  element,
  hovered,
  invalid,
  knobProps,
  pressed,
  selected,
}: Props): JSX.Element {
  const active = hovered || pressed;

  const states = {
    "data-disabled": disabled || undefined,
    "data-hovered": hovered || undefined,
    "data-invalid": invalid || undefined,
    "data-pressed": pressed || undefined,
    "data-selected": selected || undefined,
  };

  return (
    <Track
      aria-hidden
      as="span"
      {...states}
      backgroundColor={
        disabled
          ? "colorBackgroundStrong"
          : invalid
            ? active
              ? "colorBackgroundErrorStrongest"
              : "colorBackgroundError"
            : active
              ? "colorBackgroundStrongest"
              : selected
                ? "colorBackgroundPrimary"
                : "colorBackgroundStronger"
      }
      borderColor={disabled ? "colorBorderWeak" : "colorBorderStrong"}
      data-paste-element={element + "_CONTROL"}
      {...controlProps}
    >
      <Knob
        as="span"
        {...states}
        borderColor={disabled ? "colorBorderWeak" : "colorBorderStrong"}
        data-paste-element={element + "_KNOB"}
        insetInlineStart={
          selected
            ? active
              ? "[calc(100% - 0.8125rem)]"
              : "[calc(100% - 0.75rem)]"
            : active
              ? "[0.0625rem]"
              : "space0"
        }
        {...knobProps}
      >
        {selected && (
          <Icon
            color={
              disabled ? "colorTextWeaker" : invalid ? "colorTextIconError" : "colorTextPrimary"
            }
            data-paste-element={element + "_ICON"}
            decorative
            icon={IconCheck}
            size="sizeIcon05"
          />
        )}
      </Knob>
    </Track>
  );
}
