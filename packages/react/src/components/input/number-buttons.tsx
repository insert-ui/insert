import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconChevronUp from "@tabler/icons-react/icons/IconChevronUp";
import { type JSX, type RefObject, useRef, useState } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import type { InputProps } from "./input.tsx";

declare const process: { env: { NODE_ENV?: string } };

type NumberButtonsProps = Pick<InputProps, "i18nStepDownLabel" | "i18nStepUpLabel" | "variant"> & {
  input: RefObject<HTMLInputElement | null>;
};

const Controls = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "&:has(> button:disabled)": { display: "none" },
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    marginInlineEnd: "space30",
    rowGap: "space10",
  },
});

export function NumberButtons({
  i18nStepDownLabel,
  i18nStepUpLabel,
  input,
  variant,
}: NumberButtonsProps): JSX.Element {
  const [canIncrease, setCanIncrease] = useState(true);
  const [canDecrease, setCanDecrease] = useState(true);

  const refreshAfterReset = useRef<(() => void) | null>(null);

  function connectButtons() {
    const field = input.current;

    if (!field) {
      return;
    }

    const refresh = () => {
      const probe = field.ownerDocument.importNode(field, false);

      probe.stepUp();
      setCanIncrease(probe.valueAsNumber !== field.valueAsNumber);
      probe.value = field.value;
      probe.stepDown();
      setCanDecrease(probe.valueAsNumber !== field.valueAsNumber);
    };

    refreshAfterReset.current = refresh;

    const reset = () => {
      // The browser restores values after reset handlers can rerender and replace this ref.
      requestAnimationFrame(() => refreshAfterReset.current?.());
    };

    const form = field.form;
    refresh();
    field.addEventListener("input", refresh);
    form?.addEventListener("reset", reset);

    return () => {
      refreshAfterReset.current = null;
      field.removeEventListener("input", refresh);
      form?.removeEventListener("reset", reset);
    };
  }

  function change(direction: "stepUp" | "stepDown") {
    const field = input.current;

    if (!field) {
      return;
    }

    field[direction]();
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
    field.focus();
  }

  if (
    process.env.NODE_ENV !== "production" &&
    (!i18nStepDownLabel?.trim() || !i18nStepUpLabel?.trim())
  ) {
    throw new Error("Input needs i18nStepDownLabel and i18nStepUpLabel for number buttons.");
  }

  const inverse = variant === "inverse";

  return (
    <Controls ref={connectButtons}>
      {(["stepUp", "stepDown"] as const).map((direction) => {
        const up = direction === "stepUp";

        return (
          <Button
            _focusVisible={{
              boxShadow: inverse ? "shadowBorderInverseStrong" : "shadowBorderPrimary",
            }}
            aria-label={up ? i18nStepUpLabel : i18nStepDownLabel}
            backgroundColor={
              inverse ? "colorBackgroundInverseElevation" : "colorBackgroundBodyElevation"
            }
            borderRadius="borderRadius20"
            color={inverse ? "colorTextIconInverse" : "colorTextIcon"}
            key={direction}
            onPress={() => change(direction)}
            padding="space20"
            size="reset"
            type="button"
            variant="reset"
            visibility={(up ? canIncrease : canDecrease) ? "visible" : "hidden"}
          >
            <Icon decorative icon={up ? IconChevronUp : IconChevronDown} size="sizeIcon10" />
          </Button>
        );
      })}
    </Controls>
  );
}
