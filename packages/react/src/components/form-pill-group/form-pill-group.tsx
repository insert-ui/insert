"use client";

import { createContext, type JSX, type ReactNode, useId, useImperativeHandle } from "react";
import { FocusScope, useFocusManager } from "react-aria/FocusScope";
import { mergeRefs } from "react-aria/mergeRefs";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { type FormPillStateReturn, splitState } from "./use-form-pill-state.ts";

type Layout = { size: "default" | "large"; variant: "listbox" | "tree" };

export const FormPillContext = createContext<Layout>({ size: "default", variant: "listbox" });

export type FormPillGroupProps = Omit<BoxProps, "as" | "children" | "size" | "role" | "tabIndex"> &
  FormPillStateReturn &
  Partial<Layout> & {
    "aria-label": string;
    children: ReactNode;
    element?: string;
    i18nKeyboardControls: string;
  };

const Group = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: { base: "flex" },
    flexWrap: "wrap",
    lineHeight: "lineHeight30",
    margin: "space0",
    maxWidth: "[100%]",
    padding: "space0",
  },
  variants: { large: { false: { gap: "space20" }, true: { gap: "space30" } } },
});

function Collection(input: FormPillGroupProps): JSX.Element {
  const {
    props: {
      "aria-describedby": description,
      children,
      element = "FORM_PILL_GROUP",
      i18nKeyboardControls,
      ref,
      size = "default",
      variant = "listbox",
      ...props
    },
    state,
  } = splitState(input);

  const controls = useId();

  const focus = useFocusManager();
  const { currentId, manager, setCurrentId } = state;
  useImperativeHandle(manager, () => focus, [focus]);

  function syncTabStop(root: HTMLDivElement | null) {
    if (!root) {
      return;
    }

    const pills = Array.from(root.querySelectorAll<HTMLElement>("[data-form-pill]")).filter(
      (pill) => !pill.hidden && getComputedStyle(pill).display !== "none",
    );

    const current = pills.find((pill) => pill.id === currentId) ?? pills[0];

    if (current?.id !== currentId) {
      setCurrentId(current?.id);
    }
  }

  return (
    <FormPillContext.Provider value={{ size, variant }}>
      <Group
        aria-multiselectable="true"
        aria-orientation="horizontal"
        id={state.baseId}
        {...props}
        aria-describedby={[description, controls].filter(Boolean).join(" ")}
        data-paste-element={element}
        large={size === "large"}
        ref={mergeRefs(syncTabStop, ref)}
        role={variant}
        tabIndex={-1}
      >
        <ScreenReaderOnly id={controls}>{i18nKeyboardControls}</ScreenReaderOnly>
        {children}
      </Group>
    </FormPillContext.Provider>
  );
}

export function FormPillGroup(props: FormPillGroupProps): JSX.Element {
  return (
    <FocusScope>
      <Collection {...props} />
    </FocusScope>
  );
}
