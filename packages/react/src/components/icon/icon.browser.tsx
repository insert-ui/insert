import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import { createRef } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Text } from "../text/index.ts";
import { Icon } from "./index.ts";

const { sizings, textColors } = lightTheme;

test("a decorative icon fills the default frame and inherits text color", async () => {
  const ref = createRef<HTMLSpanElement>();

  const row = render(
    <Text alignItems="center" color="colorTextLink" display="flex">
      <Icon decorative icon={IconCalendar} ref={ref} /> Today
    </Text>,
  );

  const drawing = row.querySelector("svg")!;
  const size = resolve("width", sizings.sizeIcon30);

  expect(computed(drawing, "width")).toBe(size);
  expect(computed(drawing, "height")).toBe(size);
  expect(computed(drawing, "stroke")).toBe(computed(row, "color"));
  expect(ref.current?.getBoundingClientRect().height).toBe(row.getBoundingClientRect().height);
  await expect.element(page.getByRole("img")).not.toBeInTheDocument();
});

test("a meaningful icon has the translated name and accepts style overrides", async () => {
  const frame = render(
    <Icon
      _hover={{ color: "colorTextLink" }}
      as="i"
      className="deadline"
      color="colorTextError"
      icon={IconCalendar}
      size="sizeIcon40"
      style={{ opacity: 0.8 }}
      title="Date limite"
    />,
  );

  const drawing = page.getByRole("img", { name: "Date limite" });

  await expect.element(drawing).toBeVisible();
  expect(computed(drawing.element(), "width")).toBe(resolve("width", sizings.sizeIcon40));
  expect(frame.localName).toBe("i");
  expect(frame.classList.contains("deadline")).toBe(true);
  expect(computed(frame, "opacity")).toBe("0.8");
  await userEvent.unhover(frame);
  expect(computed(drawing.element(), "stroke")).toBe(resolve("color", textColors.colorTextError));
  await userEvent.hover(frame);
  expect(computed(drawing.element(), "stroke")).toBe(resolve("color", textColors.colorTextLink));
});

test("a breakpoint override keeps the default icon size below the breakpoint", async () => {
  const frame = render(<Icon decorative icon={IconCalendar} size={{ md: "sizeIcon50" }} />);

  await page.viewport(640, 600);
  expect(computed(frame, "width")).toBe(resolve("width", sizings.sizeIcon30));
  await page.viewport(1080, 600);
  expect(computed(frame, "width")).toBe(resolve("width", sizings.sizeIcon50));
});

test("hiding an icon on wide screens keeps its frame on small screens", async () => {
  const frame = render(
    <Icon
      decorative
      display={{ md: "none" }}
      icon={IconCalendar}
      lineHeight={{ md: "lineHeight40" }}
      verticalAlign={{ md: "top" }}
    />,
  );

  await page.viewport(640, 600);

  const drawing = frame.querySelector("svg")!;

  expect(computed(drawing, "width")).toBe(resolve("width", sizings.sizeIcon30));
  expect(computed(frame, "line-height")).toBe("0px");
  expect(computed(frame, "vertical-align")).toBe("middle");
  await page.viewport(1080, 600);
  expect(computed(frame, "display")).toBe("none");
});
