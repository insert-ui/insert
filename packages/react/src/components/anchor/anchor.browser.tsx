import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Anchor } from "./index.ts";

const { boxShadows, textColors } = lightTheme;

for (const variant of ["default", "inverse"] as const) {
  const inverse = variant === "inverse";

  test(variant + " link shows focus, hover and pressed styles", async () => {
    const link = render(
      <Anchor href="#docs" variant={variant}>
        Documentation
      </Anchor>,
    );

    await userEvent.unhover(link);
    expect(computed(link, "color")).toBe(
      resolve("color", inverse ? textColors.colorTextInverse : textColors.colorTextLink),
    );
    expect(computed(link, "text-decoration-line")).toBe("underline");
    await userEvent.tab();
    await expect.element(page.getByRole("link", { name: "Documentation" })).toHaveFocus();
    expect(computed(link, "box-shadow")).toBe(
      resolve("box-shadow", inverse ? boxShadows.shadowFocusInverse : boxShadows.shadowFocus),
    );
    await userEvent.hover(link);
    expect(computed(link, "color")).toBe(
      resolve("color", inverse ? textColors.colorTextInverse : textColors.colorTextLinkStronger),
    );
    expect(computed(link, "text-decoration-line")).toBe("none");

    const { x, y } = link.getBoundingClientRect();
    const pointer = { button: "left", clickCount: 1, x: x + 1, y: y + 1 } as const;
    await cdp().send("Input.dispatchMouseEvent", { ...pointer, type: "mousePressed" });
    expect(computed(link, "color")).toBe(
      resolve("color", inverse ? textColors.colorTextInverse : textColors.colorTextLinkStrongest),
    );
    await cdp().send("Input.dispatchMouseEvent", { ...pointer, type: "mouseReleased", x: 0, y: 0 });
  });

  test(variant + " accepts consumer styles and external link overrides", async () => {
    const link = render(
      <Anchor
        _hover={{ color: "colorTextError" }}
        className="help"
        color="colorText"
        href="https://example.com"
        rel="help"
        style={{ letterSpacing: "2px" }}
        target="_self"
        variant={variant}
      >
        Help
      </Anchor>,
    );

    expect(link.getAttribute("rel")).toBe("help");
    expect(link.getAttribute("target")).toBe("_self");
    expect(link.classList.contains("help")).toBe(true);
    expect(computed(link, "letter-spacing")).toBe("2px");
    await userEvent.unhover(link);
    expect(computed(link, "color")).toBe(resolve("color", textColors.colorText));
    await userEvent.hover(link);
    expect(computed(link, "color")).toBe(resolve("color", textColors.colorTextError));
  });
}

test("the external indicator adds its translation to the link name", async () => {
  const link = render(
    <Anchor href="https://example.com" i18nExternalLinkLabel="(enlace externo)" showExternal>
      Ayuda
    </Anchor>,
  );

  expect(link.getAttribute("rel")).toBe("noreferrer noopener");
  expect(link.getAttribute("target")).toBe("_blank");
  await expect
    .element(page.getByRole("link", { exact: true, name: "Ayuda (enlace externo)" }))
    .toBeVisible();
});

test("a false flag hides the external icon and its label", async () => {
  const link = render(
    <Anchor href="/plans" i18nExternalLinkLabel="(external)" showExternal={false}>
      Plans
    </Anchor>,
  );

  expect(link.querySelector("svg")).toBeNull();
  await expect.element(page.getByRole("link", { exact: true, name: "Plans" })).toBeVisible();
});

test("Tab skips excluded links and Enter follows the native link", async () => {
  const ref = createRef<HTMLAnchorElement>();
  const click = vi.fn();
  const focus = vi.fn();
  const blur = vi.fn();
  render(
    <>
      <Anchor href="#skip" tabIndex={-1}>
        Skip
      </Anchor>
      <Anchor
        aria-current="page"
        href="#docs"
        onBlur={blur}
        onClick={click}
        onFocus={focus}
        ref={ref}
        tabIndex={0}
      >
        Documentation
      </Anchor>
      <Anchor href="#next">Next</Anchor>
    </>,
  );
  await userEvent.tab();
  expect(document.activeElement).toBe(ref.current);
  expect(ref.current?.getAttribute("aria-current")).toBe("page");
  expect(ref.current?.hasAttribute("target")).toBe(false);
  expect(ref.current?.hasAttribute("rel")).toBe(false);
  expect(focus).toHaveBeenCalledOnce();
  await userEvent.keyboard("{Enter}");
  await expect.poll(() => location.hash).toBe("#docs");
  expect(click).toHaveBeenCalledOnce();
  await userEvent.tab();
  expect(blur).toHaveBeenCalledOnce();
});
