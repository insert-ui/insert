import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { ToggleButton } from "./index.ts";

const { backgroundColors, boxShadows, textColors } = lightTheme;

test("a press ends on release but selection persists until the next activation", async () => {
  const change = vi.fn();
  const press = vi.fn();
  const ref = createRef<HTMLButtonElement>();

  render(
    <div>
      <Button>Save</Button>
      <ToggleButton aria-label="Bold" onChange={change} onPress={press} ref={ref}>
        <span aria-hidden>B</span>
      </ToggleButton>
    </div>,
  );

  const save = page.getByRole("button", { name: "Save" });
  const bold = page.getByRole("button", { name: "Bold" });
  expect(ref.current).toBe(bold.element());
  await userEvent.tab();
  await userEvent.keyboard("[Space>]");
  await expect.element(save).toHaveAttribute("data-pressed");
  await userEvent.keyboard("[/Space]");
  await expect.element(save).not.toHaveAttribute("data-pressed");
  await expect.element(save).not.toHaveAttribute("aria-pressed");

  await userEvent.tab();
  await expect.element(bold).toHaveFocus();
  await expect.element(bold).toHaveAttribute("aria-pressed", "false");
  await userEvent.keyboard("[Space>]");
  await expect.element(bold).toHaveAttribute("data-pressed");
  await expect.element(bold).toHaveAttribute("aria-pressed", "false");
  await userEvent.keyboard("[/Space]");
  await expect.element(bold).not.toHaveAttribute("data-pressed");
  await expect.element(bold).toHaveAttribute("aria-pressed", "true");
  await userEvent.keyboard("{Enter}");
  await expect.element(bold).toHaveAttribute("aria-pressed", "false");
  await bold.click();
  await expect.element(bold).toHaveAttribute("aria-pressed", "true");
  expect(change.mock.calls).toEqual([[true], [false], [true]]);
  expect(press).toHaveBeenCalledTimes(3);
});

test("the controlling app can decline a change", async () => {
  const change = vi.fn();

  const button = render(
    <ToggleButton isSelected onChange={change}>
      Follow
    </ToggleButton>,
  );

  await userEvent.click(button);
  expect(change.mock.calls).toEqual([[false]]);
  expect(button.getAttribute("aria-pressed")).toBe("true");
});

test.each(["secondary", "secondary_icon", "destructive_secondary"] as const)(
  "%s shows selection, focus and consumer overrides",
  async (variant) => {
    const destructive = variant === "destructive_secondary";

    const target = render(
      <div data-target>
        <ToggleButton transition="none" variant={variant}>
          Follow
        </ToggleButton>
        <ToggleButton
          _pressed={{ color: "colorText" }}
          className="custom"
          defaultSelected
          paddingY="space0"
          style={{ borderRadius: 7 }}
          variant={variant}
        >
          Pin
        </ToggleButton>
      </div>,
    );

    const button = page.getByRole("button", { name: "Follow" }).element();
    await userEvent.unhover(button);
    expect(computed(button, "background-color")).toBe(
      resolve("background-color", backgroundColors.colorBackgroundBody),
    );
    await userEvent.tab();
    const focus = resolve("box-shadow", boxShadows.shadowFocusShadowBorder);
    expect(computed(button, "box-shadow")).toBe(focus);
    await userEvent.keyboard("[Space]");
    expect(computed(button, "box-shadow")).toBe(focus);
    await userEvent.tab();

    const selected = resolve(
      "background-color",
      destructive
        ? backgroundColors.colorBackgroundErrorWeakest
        : backgroundColors.colorBackgroundPrimaryWeakest,
    );

    expect(computed(button, "background-color")).toBe(selected);
    await userEvent.hover(button);
    expect(computed(button, "color")).toBe(
      resolve(
        "color",
        destructive ? textColors.colorTextErrorStronger : textColors.colorTextPrimaryStronger,
      ),
    );
    const custom = target.querySelector(".custom")!;
    expect(computed(custom, "padding-top")).toBe("0px");
    expect(computed(custom, "border-radius")).toBe("7px");
    expect(computed(custom, "background-color")).toBe(selected);
    expect(computed(custom, "color")).toBe(resolve("color", textColors.colorText));
  },
);

test("disabled and loading block changes and hidden overrides display", async () => {
  const change = vi.fn();
  render(
    <div>
      <ToggleButton display="inline-flex" hidden>
        Hidden
      </ToggleButton>
      <ToggleButton defaultSelected disabled onChange={change}>
        Follow
      </ToggleButton>
      <ToggleButton defaultSelected loading onChange={change}>
        Pin
      </ToggleButton>
    </div>,
  );
  expect(computed(page.getByText("Hidden").element().closest("button")!, "display")).toBe("none");
  const disabled = page.getByRole("button", { name: "Follow" });
  const pending = page.getByRole("button", { name: "Pin" });
  await expect.element(disabled).toBeDisabled();
  await userEvent.tab();
  await expect.element(pending).toHaveFocus();
  await userEvent.keyboard("{Enter}[Space]");
  await userEvent.click(disabled.element(), { force: true });
  await expect.element(disabled).toHaveAttribute("aria-pressed", "true");
  await expect.element(pending).toHaveAttribute("aria-pressed", "true");
  expect(change).not.toHaveBeenCalled();
});
