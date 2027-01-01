import { createRef } from "react";
import { expect, test } from "vitest";
import { cdp, page } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { SkeletonLoader } from "./index.ts";

test("a busy line fills its container without creating a live region", () => {
  const line = render(<SkeletonLoader />);
  expect(line.getBoundingClientRect().width).toBe(document.body.clientWidth);
  expect(computed(line, "height")).toBe(resolve("height", lightTheme.sizings.sizeIcon20));
  expect(computed(line, "border-radius")).toBe(
    resolve("border-radius", lightTheme.radii.borderRadius20),
  );
  expect(computed(line, "pointer-events")).toBe("none");
  expect(computed(line, "overflow")).toBe("hidden");
  expect(line.getAttribute("aria-busy")).toBe("true");
  expect(line.matches("[role], [aria-live]")).toBe(false);
});

test("size sets both dimensions and narrower props override it", async () => {
  const ref = createRef<HTMLDivElement>();

  const avatar = render(
    <SkeletonLoader
      aria-hidden
      borderRadius="borderRadiusCircle"
      borderTopRightRadius="borderRadius0"
      className="avatar"
      maxWidth="size20"
      ref={ref}
      size="sizeIcon70"
      style={{ opacity: 0.8 }}
      width={{ md: "size30" }}
    />,
  );

  expect(avatar).toBe(ref.current);
  expect(avatar.classList.contains("avatar")).toBe(true);
  expect(avatar.getAttribute("aria-hidden")).toBe("true");
  expect(computed(avatar, "opacity")).toBe("0.8");
  await page.viewport(640, 600);
  expect(computed(avatar, "width")).toBe("32px");
  expect(computed(avatar, "height")).toBe("32px");
  expect(computed(avatar, "border-top-left-radius")).toBe("50%");
  expect(computed(avatar, "border-top-right-radius")).toBe("0px");
  await page.viewport(1080, 600);
  expect(computed(avatar, "width")).toBe(resolve("width", lightTheme.sizings.size20));
});

test("the highlight follows the theme and stops for reduced motion", async () => {
  const line = render(<SkeletonLoader />);

  for (const [name, theme] of [
    ["light", lightTheme],
    ["dark", darkTheme],
  ] as const) {
    line.setAttribute("data-panda-theme", name);
    expect(computed(line, "background-color")).toBe(
      resolve("color", theme.backgroundColors.colorBackgroundStrong),
    );
    const shine = getComputedStyle(line, "::after");
    expect(shine.backgroundImage).toContain(
      resolve("color", theme.backgroundColors.colorBackground),
    );
    expect(shine.animationDuration).toBe("4.5s");
    expect(shine.animationIterationCount).toBe("infinite");
  }

  const [sweep] = line.getAnimations({ subtree: true });

  if (!sweep) {
    throw new Error("Expected the highlight to move");
  }

  sweep.pause();
  sweep.currentTime = 0;
  const start = getComputedStyle(line, "::after").transform;
  sweep.currentTime = 2250;
  const end = getComputedStyle(line, "::after").transform;
  expect(end).not.toBe(start);
  sweep.currentTime = 4000;
  expect(getComputedStyle(line, "::after").transform).toBe(end);

  try {
    await cdp().send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    expect(getComputedStyle(line, "::after").display).toBe("none");
    expect(line.getAnimations({ subtree: true })).toHaveLength(0);
    expect(computed(line, "background-color")).toBe(
      resolve("color", darkTheme.backgroundColors.colorBackgroundStrong),
    );
  } finally {
    await cdp().send("Emulation.setEmulatedMedia", { features: [] });
  }
});
