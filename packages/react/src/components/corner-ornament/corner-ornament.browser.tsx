import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { CornerOrnament, CornerOrnamentBase, CornerOrnamentContainer } from "./index.ts";

for (const dir of ["ltr", "rtl"]) {
  for (const position of ["bottom_end", "top_end"] as const) {
    test.each([
      { cornerOrnamentType: "avatar", start: 24, top: -4 },
      { cornerOrnamentType: "badge", start: 25, top: -5 },
      { cornerOrnamentType: "icon", start: 22, top: -6 },
    ] as const)(
      "$cornerOrnamentType at " + position + " in " + dir,
      ({ cornerOrnamentType, start, top }) => {
        const marker = createRef<HTMLDivElement>();
        const base = createRef<HTMLDivElement>();

        const root = render(
          <CornerOrnamentContainer
            cornerOrnamentType={cornerOrnamentType}
            dir={dir}
            position={position}
            size="sizeIcon80"
          >
            <CornerOrnamentBase ref={base}>Cart</CornerOrnamentBase>
            <CornerOrnament ref={marker}>10</CornerOrnament>
          </CornerOrnamentContainer>,
        );

        const rect = root.getBoundingClientRect();
        const ornament = marker.current?.getBoundingClientRect();

        if (!ornament || !base.current) {
          throw new Error("Missing ornament parts");
        }

        expect(base.current.getBoundingClientRect()).toMatchObject({ height: 40, width: 40 });
        expect(dir === "ltr" ? ornament.left - rect.left : rect.right - ornament.right).toBeCloseTo(
          start,
        );
        expect(ornament.top - rect.top).toBe(position === "top_end" ? top : start);
        expect(computed(base.current, "mask-image")).not.toBe("none");
        const path = root.querySelector("mask path");

        if (!path) {
          throw new Error("Missing cutout");
        }

        expect(computed(path, "transform")).toBe(
          dir === "rtl" ? "matrix(-1, 0, 0, 1, 1, 0)" : "none",
        );
        expect(root).toHaveAttribute("data-paste-element", "CORNER_ORNAMENT_CONTAINER");
        expect(base.current).toHaveAttribute("data-paste-element", "CORNER_ORNAMENT_BASE");
        expect(marker.current).toHaveAttribute("data-paste-element", "CORNER_ORNAMENT");
      },
    );
  }
}

test("the default marker leaves the button target and keyboard intact", async () => {
  const click = vi.fn();

  const root = render(
    <CornerOrnamentContainer cornerOrnamentType="icon" size="sizeIcon80">
      <CornerOrnamentBase>
        <button aria-label="Calls" onClick={click} style={{ height: 40, width: 40 }} type="button">
          ☎
        </button>
      </CornerOrnamentBase>
      <CornerOrnament aria-hidden>●</CornerOrnament>
    </CornerOrnamentContainer>,
  );

  const { left, top } = root.getBoundingClientRect();
  const target = document.elementFromPoint(left + 25, top + 27);
  expect(target).toHaveRole("button");
  await userEvent.tab();
  expect(target).toHaveFocus();
  const base = root.querySelector('[data-paste-element="CORNER_ORNAMENT_BASE"]');

  if (!base) {
    throw new Error("Missing base");
  }

  expect(computed(base, "mask-image")).toBe("none");
  await userEvent.keyboard("{Enter}");
  expect(click).toHaveBeenCalledOnce();
});

test("hidden takes precedence over display on all three parts", () => {
  const root = render(
    <CornerOrnamentContainer cornerOrnamentType="icon" display="flex" hidden size="sizeIcon50">
      <CornerOrnamentBase display="block" hidden />
      <CornerOrnament display="block" hidden />
    </CornerOrnamentContainer>,
  );

  for (const part of [root, ...root.querySelectorAll("[data-paste-element]")]) {
    expect(computed(part, "display")).toBe("none");

    for (const value of ["Until-Found", "until-found"]) {
      part.setAttribute("hidden", value);
      expect(computed(part, "display")).toBe(part === root ? "flex" : "block");
      expect(computed(part, "content-visibility")).toBe("hidden");
    }

    part.removeAttribute("hidden");
  }
});

test("style props, attributes, refs and events reach each part", async () => {
  const ref = createRef<HTMLDivElement>();
  const click = vi.fn();

  const root = render(
    <CornerOrnamentContainer
      className="cart"
      cornerOrnamentType="badge"
      display="grid"
      element="CART"
      onClick={click}
      ref={ref}
      size="sizeIcon80"
    >
      <CornerOrnamentBase element="BASE" padding="space20" size="sizeIcon70">
        Cart
      </CornerOrnamentBase>
      <CornerOrnament element="COUNT" style={{ opacity: 0.5 }} top="2px">
        10
      </CornerOrnament>
    </CornerOrnamentContainer>,
  );

  expect(root).toBe(ref.current);
  expect(root).toHaveClass("cart");
  expect(computed(root, "display")).toBe("grid");
  expect(root).toHaveAttribute("data-paste-element", "CART");
  const base = root.querySelector('[data-paste-element="BASE"]');
  const marker = root.querySelector('[data-paste-element="COUNT"]');

  if (!base || !marker) {
    throw new Error("Missing ornament parts");
  }

  expect(base).toHaveAttribute("data-paste-element", "BASE");
  expect(marker).toHaveAttribute("data-paste-element", "COUNT");
  expect(computed(base, "padding")).toBe("4px");
  expect(computed(base, "width")).toBe("32px");
  expect(computed(marker, "top")).toBe("2px");
  expect(computed(marker, "opacity")).toBe("0.5");
  await userEvent.click(base);
  expect(click).toHaveBeenCalledOnce();
});

test("the cutout and marker follow the nearest direction as it changes", () => {
  const marker = createRef<HTMLDivElement>();

  const root = render(
    <div dir="rtl">
      <div dir="ltr">
        <CornerOrnamentContainer cornerOrnamentType="icon" data-target dir="rtl" size="sizeIcon80">
          <CornerOrnamentBase>Calls</CornerOrnamentBase>
          <CornerOrnament ref={marker}>10</CornerOrnament>
        </CornerOrnamentContainer>
      </div>
    </div>,
  );

  const path = root.querySelector("mask path");

  if (!path || !marker.current || !root.parentElement) {
    throw new Error("Missing ornament parts");
  }

  for (const direction of ["rtl", "ltr", "rtl"]) {
    root.setAttribute("dir", direction);
    const rect = root.getBoundingClientRect();
    const ornament = marker.current.getBoundingClientRect();
    expect(
      direction === "ltr" ? ornament.left - rect.left : rect.right - ornament.right,
    ).toBeCloseTo(22);
    expect(computed(path, "transform")).toBe(
      direction === "rtl" ? "matrix(-1, 0, 0, 1, 1, 0)" : "none",
    );
  }

  root.setAttribute("style", "direction:ltr");
  expect(computed(path, "transform")).toBe("none");
  root.removeAttribute("dir");
  expect(computed(path, "transform")).toBe("none");
  root.removeAttribute("style");
  root.parentElement.removeAttribute("dir");
  root.parentElement.parentElement?.removeAttribute("dir");
  root.parentElement.style.direction = "rtl";
  expect(computed(path, "transform")).toBe("matrix(-1, 0, 0, 1, 1, 0)");
});

test.each(["ltr", "rtl"] as const)(
  "padding, gap and root font size preserve placement in %s",
  (direction) => {
    const marker = createRef<HTMLDivElement>();
    const base = createRef<HTMLDivElement>();
    const previous = document.documentElement.style.fontSize;

    try {
      document.documentElement.style.fontSize = "10px";
      render(
        <div style={{ direction }}>
          <CornerOrnamentContainer cornerOrnamentType="icon" padding="space40" size="sizeIcon80">
            <CornerOrnamentBase
              flexDirection="column"
              gap="space20"
              justifyContent="center"
              ref={base}
            >
              <span style={{ height: 10 }}>A</span>
            </CornerOrnamentBase>
            <CornerOrnament ref={marker}>10</CornerOrnament>
          </CornerOrnamentContainer>
        </div>,
      );
      const rect = base.current?.getBoundingClientRect();
      const child = base.current?.firstElementChild?.getBoundingClientRect();
      const ornament = marker.current?.getBoundingClientRect();

      if (!rect || !child || !ornament) {
        throw new Error("Missing ornament parts");
      }

      expect(rect.width).toBe(25);
      expect(child.top - rect.top).toBe(7.5);
      expect(ornament.top - rect.top).toBeCloseTo(13.75);
      expect(
        direction === "rtl" ? rect.right - ornament.right : ornament.left - rect.left,
      ).toBeCloseTo(13.75);
    } finally {
      document.documentElement.style.fontSize = previous;
    }
  },
);

for (const direction of ["ltr", "rtl"] as const) {
  test.each(["base", "marker"])(
    "a different %s text direction keeps the " + direction + " corner",
    (part) => {
      const opposite = direction === "ltr" ? "rtl" : "ltr";
      const base = createRef<HTMLDivElement>();
      const marker = createRef<HTMLDivElement>();

      const root = render(
        <CornerOrnamentContainer cornerOrnamentType="icon" size="sizeIcon80" style={{ direction }}>
          <CornerOrnamentBase
            ref={base}
            style={{ direction: part === "base" ? opposite : undefined }}
          >
            Cart
          </CornerOrnamentBase>
          <CornerOrnament
            ref={marker}
            style={{ direction: part === "marker" ? opposite : undefined }}
          >
            10
          </CornerOrnament>
        </CornerOrnamentContainer>,
      );

      const path = root.querySelector("mask path");

      if (!base.current || !marker.current || !path) {
        throw new Error("Missing ornament parts");
      }

      expect(computed(base.current, "direction")).toBe(part === "base" ? opposite : direction);
      expect(computed(marker.current, "direction")).toBe(part === "marker" ? opposite : direction);
      const rect = base.current.getBoundingClientRect();
      const ornament = marker.current.getBoundingClientRect();
      expect(
        direction === "ltr" ? ornament.left - rect.left : rect.right - ornament.right,
      ).toBeCloseTo(22);
      expect(computed(path, "transform")).toBe(
        direction === "rtl" ? "matrix(-1, 0, 0, 1, 1, 0)" : "none",
      );
    },
  );
}
