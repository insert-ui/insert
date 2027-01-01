import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Box } from "../box/index.ts";
import { SiblingBox } from "./index.ts";

test("defaults to a decorative centered Box", () => {
  const box = render(<SiblingBox />);
  expect(box.tagName).toBe("DIV");
  expect(box.getAttribute("aria-hidden")).toBe("true");
  expect(computed(box, "display")).toBe("inline-flex");
  expect(computed(box, "align-items")).toBe("center");
  expect(computed(box, "justify-content")).toBe("center");
  expect(computed(box, "flex-shrink")).toBe("0");
  expect(computed(box, "transition-duration")).toBe("0.12s");
});

test("the adjacent checkbox drives a nested indicator and its direct children", async () => {
  const ref = createRef<HTMLSpanElement>();
  const click = vi.fn();

  const box = render(
    <>
      <input id="alerts" type="checkbox" />
      <label htmlFor="alerts">
        Alerts
        <span>
          <SiblingBox
            _activeSibling={{ fontStyle: "italic" }}
            _boxChild={{ visibility: "hidden" }}
            _checkedAndActiveSibling={{ textDecorationLine: "underline" }}
            _checkedAndFocusSibling={{ outlineWidth: "4px" }}
            _checkedSibling={{ opacity: 0.6 }}
            _checkedSiblingAndBoxChild={{ visibility: "visible" }}
            _focusSibling={{ outlineStyle: "solid" }}
            aria-hidden={false}
            as="span"
            className="mark"
            data-target=""
            display="flex"
            onClick={click}
            padding="space20"
            ref={ref}
            style={{ flexShrink: 2 }}
            transition="none"
          >
            <span>
              <b>!</b>
            </span>
          </SiblingBox>
        </span>
      </label>
    </>,
  );

  expect(ref.current).toBe(box);
  expect(box.classList.contains("mark")).toBe(true);
  expect(box.getAttribute("aria-hidden")).toBe("false");
  expect(computed(box, "display")).toBe("flex");
  expect(computed(box, "flex-shrink")).toBe("2");
  const child = box.querySelector("span")!;
  expect(computed(child, "visibility")).toBe("hidden");
  await userEvent.tab();
  expect(computed(box, "outline-style")).toBe("solid");
  await userEvent.keyboard("[Space>]");
  expect(computed(box, "font-style")).toBe("italic");
  await userEvent.keyboard("[/Space]");
  expect(computed(box, "opacity")).toBe("0.6");
  expect(computed(child, "visibility")).toBe("visible");
  expect(computed(box, "outline-width")).toBe("4px");
  await userEvent.keyboard("[Space>]");
  expect(computed(box, "text-decoration-line")).toBe("underline");
  await userEvent.keyboard("[/Space]");
  await userEvent.click(box);
  expect(click).toHaveBeenCalledOnce();
});

test.each(["unchecked", "checked", "mixed"])(
  "%s invalid and disabled combinations",
  async (state) => {
    const box = render(
      <>
        <input
          aria-checked={state === "mixed" ? "mixed" : undefined}
          defaultChecked={state === "checked"}
          id="choose"
          type="checkbox"
        />
        <label htmlFor="choose">
          Choose
          <SiblingBox
            _checkedAndDisabledSibling={{ opacity: 0.4 }}
            _checkedAndHoverSibling={{ opacity: 0.8 }}
            _checkedAndInvalidAndDisabledSibling={{ letterSpacing: "4px" }}
            _checkedAndInvalidAndHoverSibling={{ letterSpacing: "2px" }}
            _checkedAndInvalidSibling={{ textTransform: "uppercase" }}
            _disabledSibling={{ cursor: "not-allowed" }}
            _hoverSibling={{ fontStyle: "italic" }}
            _invalidAndDisabledSibling={{ letterSpacing: "3px" }}
            _invalidAndHoverSibling={{ letterSpacing: "1px" }}
            _invalidSibling={{ textDecorationLine: "underline" }}
            as="span"
            data-target=""
            transition="none"
          />
        </label>
      </>,
    );

    const input = page.getByRole("checkbox", { name: "Choose" });
    await userEvent.hover(input);
    expect(computed(box, "font-style")).toBe(state === "checked" ? "normal" : "italic");
    expect(computed(box, "opacity")).toBe(state === "unchecked" ? "1" : "0.8");
    input.element().setAttribute("aria-invalid", "true");
    expect(computed(box, "text-decoration-line")).toBe("underline");
    expect(computed(box, "text-transform")).toBe(state === "checked" ? "uppercase" : "none");
    expect(computed(box, "letter-spacing")).toBe(state === "checked" ? "2px" : "1px");
    input.element().setAttribute("disabled", "");
    expect(computed(box, "cursor")).toBe("not-allowed");
    expect(computed(box, "opacity")).toBe(state === "unchecked" ? "1" : "0.4");
    expect(computed(box, "font-style")).toBe("normal");
    expect(computed(box, "letter-spacing")).toBe(state === "checked" ? "4px" : "3px");
  },
);

test.each(["radio", "file"] as const)("only matches the adjacent %s input", async (type) => {
  const box = render(
    <>
      <input id="item" type={type} />
      <label htmlFor="item">
        Item
        <SiblingBox
          _focusSibling={{ opacity: 0.5 }}
          as="span"
          data-target=""
          transition="none"
          type={type}
        />
        <SiblingBox _focusSibling={{ opacity: 0.5 }} as="span" transition="none" />
      </label>
      <label htmlFor="item">
        <SiblingBox _focusSibling={{ opacity: 0.5 }} as="span" transition="none" type={type} />
      </label>
    </>,
  );

  await userEvent.tab();
  expect(computed(box, "opacity")).toBe("0.5");
  expect(computed(box.nextElementSibling!, "opacity")).toBe("1");
  expect(computed(document.querySelector("label:last-child span")!, "opacity")).toBe("1");
});

test("a mixed checkbox styles the direct child and keeps responsive overrides", async () => {
  const box = render(
    <>
      <input aria-checked="mixed" id="all" type="checkbox" />
      <label htmlFor="all">
        Select all
        <SiblingBox
          _checkedAndActiveSibling={{ fontStyle: "italic" }}
          _checkedAndFocusSibling={{ outlineStyle: "solid" }}
          _checkedSibling={{ padding: { base: "space20", md: "space40" } }}
          _checkedSiblingAndBoxChild={{ opacity: 0.5 }}
          as="span"
          data-target=""
          transition="none"
        >
          <span>
            <b>−</b>
          </span>
        </SiblingBox>
      </label>
    </>,
  );

  await page.viewport(320, 600);
  expect(computed(box, "padding-left")).toBe("4px");
  expect(computed(box.querySelector("span")!, "opacity")).toBe("0.5");
  expect(computed(box.querySelector("b")!, "opacity")).toBe("1");
  await userEvent.tab();
  expect(computed(box, "outline-style")).toBe("solid");
  await userEvent.keyboard("[Space>]");
  expect(computed(box, "font-style")).toBe("italic");
  await userEvent.keyboard("[/Space]");
  await page.viewport(1024, 600);
  expect(computed(box, "padding-left")).toBe("12px");
});

test("hidden removes the box from layout and until-found keeps it searchable", () => {
  const box = render(<SiblingBox hidden>Upload a file</SiblingBox>);

  expect(computed(box, "display")).toBe("none");
  expect(box.getClientRects()).toHaveLength(0);

  box.removeAttribute("hidden");
  expect(computed(box, "display")).toBe("inline-flex");
  expect(box.getBoundingClientRect().width).toBeGreaterThan(0);

  box.setAttribute("hidden", "Until-Found");
  expect(computed(box, "display")).toBe("inline-flex");
  expect(computed(box, "content-visibility")).toBe("hidden");
});

test("hovering the visible mark changes the border for a clipped checked input", async () => {
  const indicator = render(
    <>
      <Box
        as="input"
        clipPath="inset(50%)"
        defaultChecked
        id="selected"
        position="absolute"
        size="sizeSquare60"
        type="checkbox"
      />
      <Box alignItems="center" as="label" display="flex" gap="space30" htmlFor="selected">
        <SiblingBox
          _checkedAndHoverSibling={{ borderStyle: "dashed" }}
          as="span"
          border="2px solid currentColor"
          data-target=""
          size="sizeSquare60"
        >
          <span>✓</span>
        </SiblingBox>
        Selected
      </Box>
    </>,
  );

  expect(computed(indicator, "border-style")).toBe("solid");
  await userEvent.hover(indicator);
  expect(computed(indicator, "border-style")).toBe("dashed");
  await userEvent.unhover(indicator);
  expect(computed(indicator, "border-style")).toBe("solid");
});
