import { createRef } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { StatusBadge, StatusObject } from "./index.ts";

const { backgroundColors, boxShadows, textColors } = lightTheme;

const variants = [
  "ProcessError",
  "ProcessWarning",
  "ProcessSuccess",
  "ProcessNeutral",
  "ProcessInProgress",
  "ProcessDisabled",
  "ProcessDraft",
  "ConnectivityAvailable",
  "ConnectivityBusy",
  "ConnectivityUnavailable",
  "ConnectivityNeutral",
  "ConnectivityOffline",
] as const;

for (const size of ["default", "small", "borderless"] as const) {
  test(size + " preserves status colors, icon sizes and spacing", () => {
    const surface = size !== "borderless";
    render(
      <>
        {variants.map((key) => (
          <StatusBadge key={key} size={size} variant={key}>
            {key}
          </StatusBadge>
        ))}
      </>,
    );

    for (const [name, status] of Object.entries(StatusObject)) {
      const badge = page.getByText(name, { exact: true }).element();
      expect(computed(badge, "color")).toBe(resolve("color", textColors[status.color]));
      expect(computed(badge, "padding")).toBe(
        { borderless: "0px", default: "4px 8px", small: "2px 4px" }[size],
      );
      expect(computed(badge, "background-color")).toBe(
        surface
          ? resolve("background-color", backgroundColors.colorBackgroundBody)
          : "rgba(0, 0, 0, 0)",
      );
      expect(computed(badge, "box-shadow")).toBe(
        surface ? resolve("box-shadow", boxShadows.shadowBorderWeaker) : "none",
      );
      const icon = badge.querySelector("svg");
      expect(icon?.getAttribute("aria-hidden")).toBe("true");
      expect(icon?.getBoundingClientRect().width).toBe(16);
    }
  });
}

test("a status stays on the same line as the surrounding paragraph text", () => {
  render(
    <p>
      <span>Invoice marked</span> <StatusBadge variant="ProcessDraft">Draft</StatusBadge>{" "}
      <span>today</span>
    </p>,
  );

  const before = page.getByText("Invoice marked").element().getBoundingClientRect();
  const badge = page.getByText("Draft").element().getBoundingClientRect();
  const after = page.getByText("today").element().getBoundingClientRect();

  expect(badge.left).toBeGreaterThan(before.right);
  expect(badge.right).toBeLessThan(after.left);
  expect(badge.top).toBeLessThan(before.bottom);
  expect(badge.bottom).toBeGreaterThan(after.top);
});

test("a narrow badge keeps its base styles and accepts responsive, state and inline styles", async () => {
  await page.viewport(360, 640);
  const ref = createRef<HTMLSpanElement>();

  const badge = render(
    <>
      <StatusBadge
        _hover={{ backgroundColor: "colorBackgroundWeak" }}
        className="custom"
        color={{ md: "colorTextSuccess" }}
        display={{ md: "flex" }}
        element="TAREA"
        paddingX={{ md: "space60" }}
        ref={ref}
        style={{ fontWeight: 500 }}
        variant="ProcessInProgress"
      >
        En curso
      </StatusBadge>
      <StatusBadge display="flex" hidden variant="ProcessDraft">
        Oculto
      </StatusBadge>
    </>,
  );

  expect(ref.current).toBe(badge);
  expect(badge).toHaveClass("custom");
  expect(badge).toHaveAttribute("data-paste-element", "TAREA");
  expect(computed(badge, "display")).toBe("inline-flex");
  expect(computed(badge, "padding-left")).toBe("8px");
  expect(computed(badge, "color")).toBe(resolve("color", textColors.colorTextNeutral));
  expect(computed(badge, "font-weight")).toBe("500");
  await expect.element(page.getByText("Oculto")).not.toBeVisible();
  await page.viewport(1024, 768);
  expect(computed(badge, "display")).toBe("flex");
  expect(computed(badge, "padding-left")).toBe("20px");
  expect(computed(badge, "color")).toBe(resolve("color", textColors.colorTextSuccess));
  await userEvent.hover(badge);
  expect(computed(badge, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackgroundWeak),
  );
  await userEvent.unhover(badge);
});
