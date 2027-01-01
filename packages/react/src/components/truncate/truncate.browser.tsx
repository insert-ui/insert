import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Anchor } from "../anchor/index.ts";
import { Flex } from "../flex/index.ts";
import { Truncate } from "./index.ts";

const name = "Internationale Kundenbetreuung und Vertragsverwaltung";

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
