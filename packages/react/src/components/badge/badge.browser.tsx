import IconPhone from "@tabler/icons-react/icons/IconPhone";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Icon } from "../icon/index.ts";
import { Badge, BadgeVariants, badgeVariantStyles, badgeButtonStyles } from "./index.ts";

const { backgroundColors, boxShadows, textColors } = lightTheme;

for (const variant of BadgeVariants) {
  test(variant + " uses its label colors and button edge", () => {
    const styles = badgeVariantStyles[variant];

    const label = render(
      <>
        <Badge as="span" variant={variant}>
          Texto
        </Badge>
        <Badge as="button" onClick={vi.fn()} variant={variant}>
          Abrir
        </Badge>
      </>,
    );

    expect(computed(label, "background-color")).toBe(
      resolve("background-color", backgroundColors[styles.backgroundColor]),
    );
    expect(computed(label, "color")).toBe(resolve("color", textColors[styles.color]));
    expect(computed(label, "box-shadow")).toBe(resolve("box-shadow", boxShadows[styles.boxShadow]));
    expect(computed(page.getByRole("button").element(), "box-shadow")).toBe(
      resolve("box-shadow", boxShadows[badgeButtonStyles[variant].boxShadow]),
    );
  });
}

test("sizes the label and decorative icons", () => {
  const ref = createRef<HTMLSpanElement>();

  const label = render(
    <>
      <Badge as="span" ref={ref} variant="neutral">
        <Icon decorative icon={IconPhone} size="sizeIcon40" />
        Voz
      </Badge>
      <Badge as="span" element="ERRORS" size="small" variant="error_counter">
        3
      </Badge>
    </>,
  );

  expect(ref.current).toBe(label);
  expect(computed(label, "padding")).toBe("4px 8px");
  const counter = page.getByText("3").element();
  expect(computed(counter, "padding")).toBe("2px 4px");
  expect(
    counter.querySelector('[data-paste-element="ERRORS_ICON"] svg')?.getAttribute("aria-hidden"),
  ).toBe("true");

  for (const icon of document.querySelectorAll("svg")) {
    expect(icon.getBoundingClientRect().width).toBe(16);
  }
});

test("translated controls use native focus, activation and link protection", async () => {
  const link = createRef<HTMLAnchorElement>();
  const button = createRef<HTMLButtonElement>();
  const click = vi.fn();
  render(
    <>
      <Badge as="span" display="flex" hidden variant="new">
        Oculto
      </Badge>
      <Badge as="a" href="#ayuda" ref={link} variant="neutral">
        Ayuda
      </Badge>
      <Badge as="button" onClick={click} ref={button} variant="new">
        Abrir
      </Badge>
      <Badge as="a" href="https://example.com" variant="info">
        Más
      </Badge>
    </>,
  );
  await expect.element(page.getByText("Oculto")).not.toBeVisible();
  const anchor = page.getByRole("link", { name: "Ayuda" }).element();
  const action = page.getByRole("button", { name: "Abrir" }).element();
  const focus = resolve("box-shadow", boxShadows.shadowFocus);

  expect(computed(anchor, "text-decoration-line")).toBe("underline");
  await userEvent.hover(anchor);
  expect(computed(anchor, "text-decoration-line")).toBe("none");
  await userEvent.hover(action);
  expect(computed(action, "box-shadow")).toBe("none");
  expect(computed(action, "top")).toBe("1px");
  await userEvent.unhover(action);
  await userEvent.tab();
  expect(computed(anchor, "box-shadow")).toBe(focus);
  await expect.element(page.getByRole("link", { name: "Ayuda" })).toHaveFocus();
  expect(document.activeElement).toBe(link.current);
  await userEvent.keyboard("{Enter}");
  await expect.poll(() => location.hash).toBe("#ayuda");
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Abrir" })).toHaveFocus();
  expect(document.activeElement).toBe(button.current);
  expect(computed(action, "box-shadow")).toBe(focus);
  expect(button.current?.type).toBe("button");
  await userEvent.keyboard("{Enter} ");
  expect(click).toHaveBeenCalledTimes(2);
  const external = page.getByText("Más").element();
  expect(external.getAttribute("rel")).toBe("noreferrer noopener");
  expect(external.getAttribute("target")).toBe("_blank");
});

test("style props override the recipe and inline styles win", async () => {
  const badge = render(
    <Badge
      _hover={{ boxShadow: "shadowBorder" }}
      as="button"
      className="custom"
      color="colorText"
      display="block"
      onClick={vi.fn()}
      paddingX={{ base: "space60" }}
      style={{ color: "purple" }}
      variant="success"
    >
      Detalles
    </Badge>,
  );

  expect(computed(badge, "display")).toBe("block");
  expect(badge.classList.contains("custom")).toBe(true);
  expect(computed(badge, "color")).toBe("rgb(128, 0, 128)");
  expect(computed(badge, "padding-left")).toBe("20px");
  await userEvent.hover(badge);
  expect(computed(badge, "box-shadow")).toBe(resolve("box-shadow", boxShadows.shadowBorder));
});

test("a count stays beside the surrounding text and can wrap as a unit", () => {
  const sentence = render(
    <p>
      <span>You have</span>{" "}
      <Badge as="span" variant="neutral_counter">
        50
      </Badge>{" "}
      <span>invitations.</span>
    </p>,
  );

  const prefix = page.getByText("You have").element();
  const start = prefix.getBoundingClientRect();
  const count = page.getByText("50").element();
  const end = page.getByText("invitations.").element().getBoundingClientRect();
  const rect = count.getBoundingClientRect();

  expect(rect.left).toBeGreaterThan(start.right);
  expect(rect.right).toBeLessThan(end.left);
  expect(rect.top).toBeLessThan(start.bottom);
  expect(rect.bottom).toBeGreaterThan(end.top);
  sentence.setAttribute("style", "width: " + Math.ceil(start.width) + "px");
  expect(count.getBoundingClientRect().top).toBeGreaterThanOrEqual(
    prefix.getBoundingClientRect().bottom,
  );
  expect(count.getBoundingClientRect().width).toBe(rect.width);
});

test("disabled buttons show the disabled cursor and skip activation", async () => {
  const click = vi.fn();

  const button = render(
    <Badge as="button" disabled onClick={click} variant="new">
      Nuevo
    </Badge>,
  );

  await userEvent.hover(button);
  expect(computed(button, "cursor")).toBe("not-allowed");
  await userEvent.tab();
  expect(button).not.toBe(document.activeElement);
  document.querySelector("button")?.click();
  expect(click).not.toHaveBeenCalled();
});

test("responsive overrides keep the badge below the breakpoint", async () => {
  await page.viewport(360, 640);

  const badge = render(
    <Badge
      as="span"
      color={{ md: "colorTextError" }}
      display={{ md: "block" }}
      paddingX={{ md: "space0" }}
      variant="default"
    >
      Estado
    </Badge>,
  );

  expect(computed(badge, "display")).toBe("inline-flex");
  expect(computed(badge, "padding-left")).toBe("8px");
  expect(computed(badge, "color")).toBe(resolve("color", textColors.colorText));
  await page.viewport(1024, 768);
  expect(computed(badge, "display")).toBe("block");
  expect(computed(badge, "padding-left")).toBe("0px");
});
