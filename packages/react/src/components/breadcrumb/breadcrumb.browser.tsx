import { createRef } from "react";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Breadcrumb, BreadcrumbItem, type BreadcrumbProps } from "./index.ts";

test("both parent links stay in keyboard order and the last one activates", async () => {
  const click = vi.fn();
  const ref = createRef<HTMLAnchorElement>();

  const nav = render(
    <Breadcrumb aria-label="Phone number hierarchy">
      <BreadcrumbItem href="#numbers">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#active" onClick={click} ref={ref}>
        Active Numbers
      </BreadcrumbItem>
      {null}
    </Breadcrumb>,
  );

  await expect
    .element(page.getByRole("navigation", { name: "Phone number hierarchy" }))
    .toBeVisible();
  expect(nav.querySelectorAll("ol > li")).toHaveLength(2);
  expect(nav.querySelector("[aria-current]")).toBeNull();
  expect(nav.querySelector("ol")!.innerText.replaceAll("\n", "")).toBe(
    "Phone Numbers/Active Numbers",
  );
  await userEvent.tab();
  await expect.element(page.getByRole("link", { name: "Phone Numbers" })).toHaveFocus();
  await userEvent.tab();
  expect(ref.current).toBe(document.activeElement);
  expect(computed(ref.current!, "box-shadow")).not.toBe("none");
  await userEvent.keyboard("{Enter}");
  expect(click).toHaveBeenCalledOnce();
});

test("a heading names the navigation and the translated text names each link", async () => {
  expectTypeOf<{ children: string }>().not.toExtend<BreadcrumbProps>();

  render(
    <div lang="fr">
      <h2 id="phones">Mes numéros</h2>
      <Breadcrumb aria-labelledby="phones">
        <BreadcrumbItem href="#home">Accueil</BreadcrumbItem>
        <BreadcrumbItem href="#active">Numéros actifs</BreadcrumbItem>
      </Breadcrumb>
    </div>,
  );

  const nav = page.getByRole("navigation", { exact: true, name: "Mes numéros" });
  await expect.element(nav).not.toHaveAttribute("aria-label");
  await expect
    .element(nav.getByRole("link", { exact: true, name: "Accueil" }))
    .toHaveAttribute("href", "#home");
  await expect
    .element(nav.getByRole("link", { exact: true, name: "Numéros actifs" }))
    .toHaveAttribute("href", "#active");
});

test("translated trail keeps source order in RTL and wraps long labels", async () => {
  const navRef = createRef<HTMLElement>();
  const current = createRef<HTMLSpanElement>();

  const nav = render(
    <Breadcrumb aria-label="مسار التنقل" dir="rtl" lang="ar" ref={navRef} style={{ width: 200 }}>
      <BreadcrumbItem href="#home">الرئيسية</BreadcrumbItem>
      <BreadcrumbItem aria-current="false">الأرقام</BreadcrumbItem>
      <BreadcrumbItem
        className="current"
        fontWeight="fontWeightBold"
        ref={current}
        style={{ letterSpacing: "1px" }}
      >
        InternationalCustomerSupportPhoneNumbers
      </BreadcrumbItem>
    </Breadcrumb>,
  );

  await expect.element(page.getByRole("navigation", { name: "مسار التنقل" })).toBeVisible();
  expect(navRef.current).toBe(nav);
  expect(nav.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
  expect(current.current).toBe(nav.querySelector("span.current"));
  expect(current.current?.getAttribute("aria-current")).toBe("page");
  expect(computed(current.current!, "font-weight")).toBe("700");
  expect(computed(current.current!, "letter-spacing")).toBe("1px");

  const [first, second, third] = Array.from(nav.querySelectorAll("li"), (item) =>
    item.getBoundingClientRect(),
  );

  expect(first!.left).toBeGreaterThanOrEqual(second!.right);
  expect(third!.top).toBeGreaterThanOrEqual(first!.bottom);
  expect(nav.scrollWidth).toBe(nav.clientWidth);
});

test("hidden items take no space and leave no trailing slash", async () => {
  const nav = render(
    <Breadcrumb aria-label="Account" display="flex" hidden>
      <BreadcrumbItem href="#home">Home</BreadcrumbItem>
      <BreadcrumbItem hidden>Private</BreadcrumbItem>
    </Breadcrumb>,
  );

  await expect.element(page.elementLocator(nav)).not.toBeVisible();
  nav.removeAttribute("hidden");
  expect(computed(nav, "display")).toBe("flex");
  const item = nav.querySelector("li[hidden]")!;
  expect(item.getBoundingClientRect().width).toBe(0);
  expect(nav.querySelector("ol")!.innerText.replaceAll("\n", "")).toBe("Home");
  item.removeAttribute("hidden");
  expect(nav.querySelector("ol")!.innerText.replaceAll("\n", "")).toBe("Home/Private");
  item.setAttribute("hidden", "until-found");
  expect(computed(item, "display")).not.toBe("none");
  expect(computed(item, "content-visibility")).toBe("hidden");
});

test("last suppresses a separator and link styles can change on hover", async () => {
  const nav = render(
    <Breadcrumb aria-label="Phone numbers" padding="space20">
      <BreadcrumbItem _hover={{ textDecoration: "overline" }} href="#home" last>
        Home
      </BreadcrumbItem>
      <BreadcrumbItem>Numbers</BreadcrumbItem>
    </Breadcrumb>,
  );

  expect(nav.querySelector("ol")!.innerText.replaceAll("\n", "")).toBe("HomeNumbers");
  expect(computed(nav, "padding-left")).not.toBe("0px");
  const link = nav.querySelector("a")!;
  await userEvent.hover(link);
  expect(computed(link, "text-decoration-line")).toBe("overline");
});
