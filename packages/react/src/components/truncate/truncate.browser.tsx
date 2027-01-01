import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Anchor } from "../anchor/index.ts";
import { Flex } from "../flex/index.ts";
import { Truncate } from "./index.ts";

const name = "Internationale Kundenbetreuung und Vertragsverwaltung";

test("hidden text takes no space and truncates again when shown", async () => {
  const line = render(
    <Truncate hidden maxWidth="size20" title={name}>
      {name}
    </Truncate>,
  );

  expect(line.getBoundingClientRect()).toMatchObject({ height: 0, width: 0 });
  await expect.element(page.elementLocator(line)).not.toBeVisible();

  line.removeAttribute("hidden");
  await expect.element(page.elementLocator(line)).toBeVisible();
  expect(computed(line, "display")).toBe("inline-block");
  expect(computed(line, "text-overflow")).toBe("ellipsis");
  expect(line.scrollWidth).toBeGreaterThan(line.clientWidth);

  for (const value of ["until-found", "Until-Found", "UNTIL-FOUND"]) {
    line.setAttribute("hidden", value);
    expect(computed(line, "display")).toBe("inline-block");
    expect(computed(line, "content-visibility")).toBe("hidden");
  }
});

test.each([1, 2])("a Flex item clips and recovers at %ix zoom", (zoom) => {
  const row = render(
    <Flex lang="de" style={{ width: 180, zoom }}>
      <span>Team</span>
      <Truncate title={name}>{name}</Truncate>
    </Flex>,
  );

  const line = row.lastElementChild!;

  expect(line.textContent).toBe(name);
  expect(line.getAttribute("title")).toBe(name);
  expect(computed(line, "white-space")).toBe("nowrap");
  expect(computed(line, "overflow")).toBe("hidden");
  expect(computed(line, "text-overflow")).toBe("ellipsis");
  expect(line.scrollWidth).toBeGreaterThan(line.clientWidth);
  expect(row.scrollWidth).toBe(row.clientWidth);

  row.setAttribute("style", `width: 800px; zoom: ${zoom}`);
  expect(line.scrollWidth).toBe(line.clientWidth);
  expect(line.textContent).toBe(name);
});

test("the link keeps its full name, underline and keyboard focus", async () => {
  const ref = createRef<HTMLSpanElement>();

  const link = render(
    <Anchor href="#team">
      <Truncate maxWidth="size20" ref={ref} title={name}>
        <strong>{name}</strong>
      </Truncate>
    </Anchor>,
  );

  const line = ref.current!;

  expect(line).toBeInstanceOf(HTMLSpanElement);
  expect(computed(line, "display")).toBe("inline-block");
  expect(computed(line, "vertical-align")).toBe("bottom");
  expect(computed(line, "text-decoration-line")).toBe("underline");
  expect(line.scrollWidth).toBeGreaterThan(line.clientWidth);
  await expect.element(page.elementLocator(link)).toHaveAccessibleName(name);
  await userEvent.tab();
  expect(document.activeElement).toBe(link);
  expect(link.matches(":focus-visible")).toBe(true);
});

test("an external link reserves room for its icon as the row shrinks", async () => {
  const row = render(
    <Flex lang="de" style={{ width: 150 }}>
      <Anchor
        alignItems="center"
        display="inline-flex"
        href="https://example.com"
        i18nExternalLinkLabel="(externer Link)"
        minWidth="size0"
        showExternal
      >
        <Truncate title={name}>{name}</Truncate>
      </Anchor>
    </Flex>,
  );

  const link = row.querySelector("a")!;
  const line = link.firstElementChild!;
  const icon = link.querySelector("svg")!;
  const bounds = icon.getBoundingClientRect();
  const text = line.getBoundingClientRect();

  expect(row.scrollWidth).toBe(row.clientWidth);
  expect(line.scrollWidth).toBeGreaterThan(line.clientWidth);
  expect(computed(line, "text-overflow")).toBe("ellipsis");
  expect(bounds.width).toBeGreaterThan(0);
  expect(bounds.left).toBeGreaterThanOrEqual(text.right);
  expect(bounds.top + bounds.height / 2).toBeCloseTo(text.top + text.height / 2);
  await expect.element(page.elementLocator(link)).toHaveAccessibleName(`${name} (externer Link)`);
  await userEvent.tab();
  expect(link.matches(":focus-visible")).toBe(true);
  expect(computed(link, "box-shadow")).not.toBe("none");

  row.setAttribute("style", "width: 800px");
  expect(line.scrollWidth).toBe(line.clientWidth);
  expect(icon.getBoundingClientRect().width).toBe(bounds.width);
});

test("the span receives attributes, events and style overrides", async () => {
  const click = vi.fn();

  const line = render(
    <Truncate
      _hover={{ whiteSpace: "normal" }}
      aria-describedby="hint"
      as="div"
      className="custom"
      onClick={click}
      style={{ fontWeight: 700 }}
      textOverflow="clip"
      title={name}
    >
      {name}
    </Truncate>,
  );

  expect(line).toBeInstanceOf(HTMLSpanElement);
  expect(line.getAttribute("aria-describedby")).toBe("hint");
  expect(line.classList.contains("custom")).toBe(true);
  expect(computed(line, "font-weight")).toBe("700");
  expect(computed(line, "max-width")).toBe("100%");
  expect(computed(line, "text-overflow")).toBe("clip");
  await userEvent.hover(line);
  expect(computed(line, "white-space")).toBe("normal");
  await userEvent.click(line);
  expect(click).toHaveBeenCalledOnce();
});
