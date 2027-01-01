import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { KeyboardKey, KeyboardKeyGroup, useKeyCombination, useKeyCombinations } from "./index.ts";

const { backgroundColors, borderColors, boxShadows, spacings } = lightTheme;

function Shortcut({ variant }: { variant: "default" | "inverse" }) {
  const state = useKeyCombination({
    enablePressStyles: true,
    keys: ["Shift", "s"],
    onCombinationPress: vi.fn(),
  });

  return (
    <KeyboardKeyGroup {...state} variant={variant}>
      <KeyboardKey keyEvent="SHIFT">Shift</KeyboardKey>
      <KeyboardKey keyEvent="s">S</KeyboardKey>
    </KeyboardKeyGroup>
  );
}

for (const variant of ["default", "inverse"] as const) {
  const inverse = variant === "inverse";

  const background = inverse
    ? backgroundColors.colorBackgroundInverse
    : backgroundColors.colorBackgroundWeak;

  const pressed = inverse
    ? backgroundColors.colorBackgroundInverseStronger
    : backgroundColors.colorBackgroundStrong;

  const shadow = inverse
    ? boxShadows.shadowBorderBottomInverseWeaker
    : boxShadows.shadowBorderBottomWeak;

  const disabledBorder = inverse
    ? borderColors.colorBorderInverseWeakest
    : borderColors.colorBorderWeakest;

  test(variant + " keys only depress on a mapped active key with feedback enabled", async () => {
    const group = render(<Shortcut variant={variant} />);
    const keys = group.querySelectorAll("kbd");
    const shift = keys.item(0);
    const s = keys.item(1);
    expect(group.tagName).toBe("DIV");
    expect(computed(group, "column-gap")).toBe(resolve("column-gap", spacings.space20));
    expect(computed(shift, "box-shadow")).toBe(resolve("box-shadow", shadow));
    await userEvent.keyboard("{Shift>}");
    expect(computed(shift, "background-color")).toBe(resolve("background-color", pressed));
    expect(computed(shift, "box-shadow")).toBe("none");
    expect(computed(s, "background-color")).toBe(resolve("background-color", background));
    await userEvent.keyboard("{/Shift}");
    expect(computed(shift, "background-color")).toBe(resolve("background-color", background));
  });

  test(variant + " disabled overrides pressed and each state accepts style props", () => {
    const group = render(
      <div>
        {[{}, { enablePressStyles: true }, { disabled: true, enablePressStyles: true }].map(
          (state, i) => (
            <KeyboardKeyGroup activeKeys={["Meta"]} key={i} variant={variant} {...state}>
              <KeyboardKey keyEvent="Meta">Command</KeyboardKey>
              <KeyboardKey backgroundColor="colorBackgroundBody" keyEvent="Meta">
                Cmd
              </KeyboardKey>
            </KeyboardKeyGroup>
          ),
        )}
      </div>,
    );

    const keys = group.querySelectorAll("kbd");
    const normal = keys.item(0);
    const active = keys.item(2);
    const disabled = keys.item(4);
    expect(computed(normal, "background-color")).toBe(resolve("background-color", background));
    expect(computed(active, "background-color")).toBe(resolve("background-color", pressed));
    expect(computed(disabled, "background-color")).toBe(resolve("background-color", background));
    expect(computed(disabled, "border-color")).toBe(resolve("border-color", disabledBorder));
    expect(computed(disabled, "box-shadow")).toBe("none");

    for (const key of [keys.item(1), keys.item(3), keys.item(5)]) {
      expect(computed(key, "background-color")).toBe(
        resolve("background-color", backgroundColors.colorBackgroundBody),
      );
    }
  });
}

test("native props and styles reach each part without adding tab stops", async () => {
  const ref = createRef<HTMLElement>();
  const groupRef = createRef<HTMLDivElement>();
  const onCopy = vi.fn();
  const onKeyDown = vi.fn();

  const group = render(
    <KeyboardKeyGroup
      aria-describedby="hint"
      className="shortcut"
      columnGap="space40"
      onKeyDown={onKeyDown}
      ref={groupRef}
    >
      <KeyboardKey
        _hover={{ borderStyle: "dashed" }}
        onCopy={onCopy}
        paddingX={["space20", "space40"]}
        ref={ref}
        style={{ fontStyle: "italic" }}
      >
        Enter
      </KeyboardKey>
    </KeyboardKeyGroup>,
  );

  const key = group.querySelector("kbd")!;
  expect(groupRef.current).toBe(group);
  expect(ref.current).toBe(key);
  expect(group.getAttribute("aria-describedby")).toBe("hint");
  expect(group.classList.contains("shortcut")).toBe(true);
  expect(computed(group, "column-gap")).toBe(resolve("column-gap", spacings.space40));
  expect(key.tabIndex).toBe(-1);
  expect(groupRef.current?.tabIndex).toBe(-1);
  key.dispatchEvent(new ClipboardEvent("copy", { bubbles: true }));
  key.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true }));
  expect(onCopy).toHaveBeenCalledOnce();
  expect(onKeyDown).toHaveBeenCalledOnce();
  expect(computed(key, "font-style")).toBe("italic");
  await page.viewport(399, 600);
  expect(computed(key, "padding-left")).toBe(resolve("padding-left", spacings.space20));
  await page.viewport(400, 600);
  expect(computed(key, "padding-left")).toBe(resolve("padding-left", spacings.space40));
  await userEvent.hover(key);
  expect(computed(key, "border-style")).toBe("dashed");
});

function StopListener({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  return (
    <div>
      <button onClick={() => setEnabled(false)} type="button">
        Stop
      </button>
      {enabled && children}
    </div>
  );
}

test("exact names and modifiers match once in either order and stop after unmount", async () => {
  const press = vi.fn();
  const keys = ["ArrowDown", "CONTROL"];

  function Listener() {
    const { activeKeys } = useKeyCombination({ keys, onCombinationPress: press });

    return <output>{activeKeys.join(",")}</output>;
  }

  const root = render(
    <StopListener>
      <Listener />
    </StopListener>,
  );

  await userEvent.keyboard("{Shift>}{Control>}{ArrowDown}{/Control}{/Shift}");
  expect(press).not.toHaveBeenCalled();
  await userEvent.keyboard("{ArrowDown>}{Control>}");
  expect(root.querySelector("output")?.textContent).toBe("arrowdown,control");
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "Control", repeat: true }));
  await userEvent.keyboard("{/Control}{/ArrowDown}");
  expect(press).toHaveBeenCalledOnce();
  expect(keys).toEqual(["ArrowDown", "CONTROL"]);
  await userEvent.keyboard("{Control>}{ArrowDown}{/Control}");
  expect(press).toHaveBeenCalledTimes(2);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  expect(root.querySelector("output")).toBeNull();
  await userEvent.keyboard("{Control>}{ArrowDown}{/Control}");
  expect(press).toHaveBeenCalledTimes(2);
});

test("multiple mappings use current callbacks, skip disabled actions and never replay on render", async () => {
  const disabled = vi.fn();
  const press = vi.fn();

  function Example() {
    const [count, setCount] = useState(0);
    useKeyCombinations({
      combinations: [
        {
          keys: ["Shift", "Q"],
          onCombinationPress: () => {
            press(count);
            setCount(count + 1);
          },
        },
        { disabled: true, keys: ["Shift", "S"], onCombinationPress: disabled },
      ],
    });

    return <output>{count}</output>;
  }

  render(<Example />);
  await userEvent.keyboard("{Shift>}sqq{/Shift}");
  expect(disabled).not.toHaveBeenCalled();
  expect(press.mock.calls).toEqual([[0], [1]]);
});

test("Meta release, changed symbol names and window blur clear held keys", async () => {
  const press = vi.fn();

  function Example() {
    const { activeKeys } = useKeyCombination({
      disabled: true,
      keys: ["Meta", "b"],
      onCombinationPress: press,
    });

    return <output>{activeKeys.join(",")}</output>;
  }

  const output = render(<Example />);
  await userEvent.keyboard("{Meta>}{b>}");
  expect(output.textContent).toBe("meta,b");
  await userEvent.keyboard("{/Meta}");
  expect(output.textContent).toBe("");
  expect(press).not.toHaveBeenCalled();
  await userEvent.keyboard("{/b}");
  window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "!" }));
  await expect.poll(() => output.textContent).toBe("!");
  window.dispatchEvent(new KeyboardEvent("keyup", { code: "Digit1", key: "1" }));
  await expect.poll(() => output.textContent).toBe("");
  await userEvent.keyboard("{Shift>}");
  window.dispatchEvent(new Event("blur"));
  await expect.poll(() => output.textContent).toBe("");
  await userEvent.keyboard("{/Shift}");
});

function pressCommandKey(key: string, repeat = false) {
  window.dispatchEvent(
    new KeyboardEvent("keydown", {
      code: "Key" + key.toUpperCase(),
      key,
      metaKey: true,
      repeat,
    }),
  );
}

test("Command shortcuts accept successive presses without letter keyups", async () => {
  const bold = vi.fn();
  const italic = vi.fn();
  const shifted = vi.fn();

  function Example() {
    const { activeKeys } = useKeyCombinations({
      combinations: [
        { keys: ["Meta", "B"], onCombinationPress: bold },
        { keys: ["Meta", "I"], onCombinationPress: italic },
        { keys: ["Meta", "Shift", "B"], onCombinationPress: shifted },
      ],
    });

    return <output>{activeKeys.join(",")}</output>;
  }

  const output = render(<Example />);
  await userEvent.keyboard("{Meta>}");

  pressCommandKey("B");
  pressCommandKey("B", true);
  expect(bold).toHaveBeenCalledOnce();
  pressCommandKey("B");
  pressCommandKey("I");
  expect(bold).toHaveBeenCalledTimes(2);
  expect(italic).toHaveBeenCalledOnce();
  await expect.poll(() => output.textContent).toBe("meta,i");
  await userEvent.keyboard("{/Meta}");
  expect(output.textContent).toBe("");

  await userEvent.keyboard("{Shift>}{Meta>}");
  pressCommandKey("I");
  pressCommandKey("B");
  expect(shifted).toHaveBeenCalledOnce();
  expect(italic).toHaveBeenCalledOnce();
  await userEvent.keyboard("{/Meta}{/Shift}");
});

test("releasing Command keeps Control held for the next shortcut", async () => {
  const press = vi.fn();

  function Example() {
    const { activeKeys } = useKeyCombination({ keys: ["Control", "K"], onCombinationPress: press });

    return <output>{activeKeys.join(",")}</output>;
  }

  const output = render(<Example />);
  await userEvent.keyboard("{Control>}{Meta}k");
  expect(press).toHaveBeenCalledOnce();
  expect(output.textContent).toBe("control");
  await userEvent.keyboard("{Meta>}");
  pressCommandKey("B");
  await userEvent.keyboard("{/Meta}k{/Control}");
  expect(press).toHaveBeenCalledTimes(2);
  expect(output.textContent).toBe("");
});

test("adding Shift to Command waits for a fresh letter before firing a shifted shortcut", async () => {
  const press = vi.fn();

  function Example() {
    const { activeKeys } = useKeyCombinations({
      combinations: [
        { keys: ["Meta", "B"], onCombinationPress: () => press("bold") },
        { keys: ["Meta", "Shift", "B"], onCombinationPress: () => press("shifted B") },
        { keys: ["Meta", "Shift", "I"], onCombinationPress: () => press("shifted I") },
      ],
    });

    return <output>{activeKeys.join(",")}</output>;
  }

  const output = render(<Example />);
  await userEvent.keyboard("{Meta>}");
  pressCommandKey("b");
  await userEvent.keyboard("{Shift>}");
  expect(press.mock.calls).toEqual([["bold"]]);
  expect(output.textContent).toBe("meta,shift");
  pressCommandKey("B");
  pressCommandKey("B", true);
  pressCommandKey("I");
  expect(press.mock.calls).toEqual([["bold"], ["shifted B"], ["shifted I"]]);
  await userEvent.keyboard("{/Meta}");
  expect(output.textContent).toBe("shift");
  await userEvent.keyboard("{/Shift}");
});
