import { createRef } from "react";
import { expect, test } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Text } from "../text/index.ts";
import { Spinner } from "./index.ts";

const { sizings, textColors } = lightTheme;

test("the track appears first and the arc appears after the delay", () => {
  const container = render(
    <Text color="colorTextLink">
      <Spinner title="Loading" />
      <Spinner delay={600} title="Loading messages" />
      <Spinner decorative delay={0} />
    </Text>,
  );

  const drawings = container.querySelectorAll("svg");
  expect(drawings).toHaveLength(3);

  for (const [index, drawing] of drawings.entries()) {
    drawing.pauseAnimations();
    const track = drawing.querySelector("circle")!;
    const arc = drawing.querySelector("g > g")!;
    const delay = [250, 600, 0][index]!;
    drawing.setCurrentTime(0);
    expect(computed(track, "stroke")).toBe(computed(container, "color"));
    expect(computed(track, "opacity")).toBe("0.25");
    expect(computed(drawing, "width")).toBe(resolve("width", sizings.sizeIcon30));

    if (delay > 0) {
      drawing.setCurrentTime((delay - 1) / 1000);
      expect(computed(arc, "opacity")).toBe("0");
    }

    drawing.setCurrentTime(delay / 1000);
    expect(computed(arc, "opacity")).toBe("1");
  }
});

test("a named spinner forwards frame props and responsive overrides", async () => {
  const ref = createRef<HTMLSpanElement>();

  const frame = render(
    <Spinner
      _hover={{ color: "colorTextLink" }}
      as="i"
      className="upload"
      color="colorTextError"
      display={{ md: "inline-flex" }}
      ref={ref}
      size={{ md: "sizeIcon50" }}
      style={{ opacity: 0.8 }}
      title="Envoi en cours"
    />,
  );

  await expect.element(page.getByRole("img", { name: "Envoi en cours" })).toBeVisible();
  expect(frame).toBe(ref.current);
  expect(frame.localName).toBe("i");
  expect(frame.classList.contains("upload")).toBe(true);
  expect(computed(frame, "opacity")).toBe("0.8");
  await page.viewport(640, 600);
  expect(computed(frame, "width")).toBe(resolve("width", sizings.sizeIcon30));
  expect(computed(frame, "display")).toBe("block");
  await page.viewport(1080, 600);
  expect(computed(frame, "width")).toBe(resolve("width", sizings.sizeIcon50));
  expect(computed(frame, "display")).toBe("inline-flex");
  await userEvent.unhover(frame);
  expect(computed(frame, "color")).toBe(resolve("color", textColors.colorTextError));
  await userEvent.hover(frame);
  expect(computed(frame, "color")).toBe(resolve("color", textColors.colorTextLink));
});

test("a decorative spinner keeps a stationary arc with reduced motion", async () => {
  const frame = render(<Spinner decorative delay={0} />);
  await expect.element(page.getByRole("img")).not.toBeInTheDocument();
  const drawing = frame.querySelector("svg")!;
  drawing.pauseAnimations();

  function visibleArc() {
    return [...frame.querySelectorAll("circle[stroke-dasharray]")].filter(
      (circle) => circle.getBoundingClientRect().width > 0,
    );
  }

  try {
    for (const value of ["no-preference", "reduce"]) {
      await cdp().send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value }],
      });
      drawing.setCurrentTime(0);
      const arcs = visibleArc();
      expect(arcs).toHaveLength(1);
      const arc = arcs[0]!;
      const start = computed(arc, "stroke-dashoffset");
      drawing.setCurrentTime(2);

      if (value === "reduce") {
        expect(computed(arc, "stroke-dashoffset")).toBe(start);
        expect(arc.getBoundingClientRect()).toMatchObject({ height: 18, width: 18 });
      } else {
        expect(computed(arc, "stroke-dashoffset")).not.toBe(start);
      }
    }
  } finally {
    await cdp().send("Emulation.setEmulatedMedia", { features: [] });
  }
});

test("only one arc appears before the motion styles load", () => {
  const frame = render(<Spinner decorative delay={0} />);
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });

  document.body.append(host);
  root.append(frame.cloneNode(true));

  const arcs = [...root.querySelectorAll("circle[stroke-dasharray]")];

  expect(arcs.filter((arc) => arc.getBoundingClientRect().width > 0)).toHaveLength(1);
});
