import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Alert } from "./index.ts";

const labels = {
  i18nErrorLabel: "Erreur",
  i18nNeutralLabel: "Information",
  i18nWarningLabel: "Avertissement",
};

for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme })) {
  test.each([
    [
      "error",
      "alert",
      "Erreur",
      "colorBackgroundErrorWeakest",
      "colorBorderErrorWeaker",
      "colorTextError",
    ],
    [
      "neutral",
      "status",
      "Information",
      "colorBackgroundNeutralWeakest",
      "colorBorderNeutralWeaker",
      "colorTextNeutral",
    ],
    [
      "warning",
      "alert",
      "Avertissement",
      "colorBackgroundWarningWeakest",
      "colorBorderWarningWeaker",
      "colorTextWarningStrong",
    ],
  ] as const)("%s in " + name, async (variant, role, label, background, border, color) => {
    const row = render(
      <div data-panda-theme={name}>
        <Alert {...labels} variant={variant}>
          Maintenance
        </Alert>
        <Alert
          {...labels}
          backgroundColor="colorBackgroundBody"
          color="colorText"
          padding="space0"
          variant={variant}
        >
          Override
        </Alert>
        <Alert {...labels} display="flex" hidden variant={variant}>
          Hidden
        </Alert>
      </div>,
    );

    const region = row.children.item(0)!;
    expect(region).toHaveAttribute("role", role);
    await expect.element(page.getByRole("img", { name: label }).first()).toBeVisible();
    expect(region.querySelector("button")).toBeNull();
    expect(computed(region, "background-color")).toBe(
      resolve("color", theme.backgroundColors[background]),
    );
    expect(computed(region, "border-top-color")).toBe(resolve("color", theme.borderColors[border]));
    expect(computed(region, "color")).toBe(resolve("color", theme.textColors[color]));
    expect(computed(region, "padding")).toBe(resolve("padding", theme.spacings.space50));
    const override = row.children.item(1)!;
    expect(computed(override, "background-color")).toBe(
      resolve("color", theme.backgroundColors.colorBackgroundBody),
    );
    expect(computed(override, "color")).toBe(resolve("color", theme.textColors.colorText));
    expect(computed(override, "padding")).toBe("0px");
    expect(computed(row.lastElementChild!, "display")).toBe("none");
  });
}

test("one translated dismiss action per activation leaves visibility to the app", async () => {
  const dismiss = vi.fn();
  const ref = createRef<HTMLDivElement>();
  const focus = vi.fn();

  const region = render(
    <Alert
      {...labels}
      className="notice"
      element="BILLING"
      i18nDismissLabel="Fermer l’alerte"
      lang="fr"
      onDismiss={dismiss}
      onFocus={focus}
      ref={ref}
      role="status"
      style={{ fontWeight: 700 }}
      variant="warning"
    >
      Votre carte expire demain.
    </Alert>,
  );

  expect(ref.current).toBe(region);
  expect(region).toHaveAttribute("role", "status");
  expect(region).toHaveAttribute("lang", "fr");
  expect(region).toHaveClass("notice");
  expect(computed(region, "font-weight")).toBe("700");
  const button = page.getByRole("button", { name: "Fermer l’alerte" });
  await userEvent.tab();
  await expect.element(button).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  expect(computed(button.element(), "outline-style")).toBe("solid");
  expect(computed(button.element(), "outline-color")).toBe(computed(button.element(), "color"));
  await expect.element(button).toHaveAttribute("data-paste-element", "BILLING_DISMISS_BUTTON");
  await userEvent.keyboard("{Enter}");
  expect(dismiss).toHaveBeenCalledOnce();
  await userEvent.keyboard(" ");
  expect(dismiss).toHaveBeenCalledTimes(2);
  await button.click();
  expect(dismiss).toHaveBeenCalledTimes(3);
  expect(region).toBeVisible();
});

test.each(["neutral", "error"] as const)(
  "one live text change for a %s update",
  async (variant) => {
    function Service() {
      const [message, setMessage] = useState("Maintenance");

      return (
        <>
          <button onClick={() => setMessage("Service rétabli")} type="button">
            Update
          </button>
          <Alert {...labels} variant={variant}>
            {message}
          </Alert>
        </>
      );
    }

    render(<Service />);

    const regions = document.querySelectorAll(
      '[role="alert"],[role="status"],[aria-live]:not([aria-live="off"])',
    );

    expect(regions).toHaveLength(1);
    const region = regions.item(0);
    expect(region).not.toHaveAttribute("aria-live");
    const changes: Array<MutationRecord> = [];
    const observer = new MutationObserver((records) => changes.push(...records));
    observer.observe(region, { characterData: true, childList: true, subtree: true });
    await page.getByRole("button", { name: "Update" }).click();
    observer.disconnect();
    expect(changes).toHaveLength(1);
    expect(changes[0]?.target.textContent).toBe("Service rétabli");
  },
);
