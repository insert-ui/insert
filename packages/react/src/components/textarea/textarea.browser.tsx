import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { TextArea } from "./index.ts";

for (const variant of ["default", "inverse"] as const) {
  const inverse = variant === "inverse";
  const { boxShadows, textColors } = lightTheme;

  for (const state of ["editable", "disabled", "readOnly", "hasError"] as const) {
    const disabled = state === "disabled";
    const readOnly = state === "readOnly";
    const hasError = state === "hasError";
    const props = { disabled, hasError, readOnly, variant };
    test(variant + " " + state, async () => {
      const ref = createRef<HTMLTextAreaElement>();

      render(
        <TextArea
          {...props}
          aria-label="Notes"
          insertAfter="To"
          insertBefore="From"
          placeholder="Message"
          ref={ref}
        />,
      );

      const field = ref.current!;
      const frame = field.parentElement!;
      expect(frame.textContent).toBe("FromTo");
      expect(field.disabled).toBe(disabled);
      expect(field.readOnly).toBe(readOnly);
      expect(field.getAttribute("aria-invalid")).toBe(String(hasError));
      expect(field.getAttribute("aria-readonly")).toBe(String(readOnly));
      expect(field.spellcheck).toBe(true);
      expect(computed(field, "resize")).toBe("none");
      expect(getComputedStyle(field, "::placeholder").color).toBe(
        resolve("color", inverse ? textColors.colorTextInverseWeaker : textColors.colorTextWeak),
      );

      if (disabled) {
        expect(computed(field, "color")).toBe(
          resolve(
            "color",
            inverse ? textColors.colorTextInverseWeakest : textColors.colorTextWeaker,
          ),
        );
      } else if (hasError) {
        expect(computed(frame, "box-shadow")).toBe(
          resolve(
            "box-shadow",
            inverse ? boxShadows.shadowBorderErrorWeak : boxShadows.shadowBorderError,
          ),
        );
      }

      await userEvent.keyboard("{Tab}");
      expect(document.activeElement === field).toBe(!disabled);

      if (!disabled) {
        await expect
          .poll(() => computed(frame, "box-shadow"))
          .toBe(
            resolve(
              "box-shadow",
              inverse ? boxShadows.shadowFocusInverse : boxShadows.shadowFocusShadowBorder,
            ),
          );
      }
    });
    test(variant + " " + state + " style overrides", () => {
      const field = render(
        <TextArea
          {...props}
          _placeholder={{ fontStyle: "normal" }}
          aria-label="Notes"
          className="notes"
          data-target
          fontStyle="italic"
          paddingLeft="space0"
          placeholder="Message"
          style={{ letterSpacing: 2 }}
        />,
      );

      expect(field.classList.contains("notes")).toBe(true);
      expect(computed(field, "padding-left")).toBe("0px");
      expect(computed(field, "font-style")).toBe("italic");
      expect(computed(field, "letter-spacing")).toBe("2px");
      expect(getComputedStyle(field, "::placeholder").fontStyle).toBe("normal");
    });
  }
}

for (const [limits, min, max] of [
  [{}, 3, 10],
  [{ rows: 6 }, 6, 10],
  [{ rows: 12 }, 12, 12],
  [{ minRows: 12 }, 12, 12],
  [{ maxRows: 16, minRows: 12 }, 12, 16],
  [{ maxRows: 5, minRows: 2, resize: "vertical", rows: 4 }, 2, 5],
] as const) {
  test("grows, scrolls and shrinks " + JSON.stringify(limits), async () => {
    const change = vi.fn();

    const field = render(
      <TextArea data-target {...limits} aria-label="Message" onChange={change} />,
    );

    const input = page.getByRole("textbox", { name: "Message" });
    const row = Number.parseFloat(computed(field, "line-height"));
    const padding = Number.parseFloat(computed(field, "padding-top")) * 2;
    expect(field.getAttribute("rows")).toBe(String(min));
    expect(field.clientHeight).toBe(min * row + padding);
    expect(computed(field, "resize")).toBe("resize" in limits ? "vertical" : "none");
    await input.fill("a\n".repeat(min + 1));
    expect(change).toHaveBeenCalled();
    expect(field.clientHeight).toBe(Math.min(min + 2, max) * row + padding);
    await input.fill("a\n".repeat(max + 2));
    expect(field.clientHeight).toBe(max * row + padding);
    expect(field.scrollHeight).toBeGreaterThan(field.clientHeight);
    await input.fill("");
    expect(field.clientHeight).toBe(min * row + padding);
  });
}

test("hidden removes the entire field including add-ons", () => {
  const frame = render(
    <TextArea aria-label="Notes" display="block" hidden insertAfter="Optional" />,
  );

  expect(frame.getClientRects()).toHaveLength(0);
});

test("submits multiline values and resets the field and its height", async () => {
  const form = createRef<HTMLFormElement>();
  render(
    <form ref={form}>
      <label htmlFor="message">Message</label>
      <TextArea aria-describedby="help" id="message" name="message" required />
      <span id="help">Include a greeting.</span>
      <TextArea aria-label="Author" name="author" readOnly value="Lee" />
      <TextArea aria-label="Draft" defaultValue="Private" disabled name="draft" />
      <button type="reset">Reset</button>
    </form>,
  );
  const message = page.getByRole("textbox", { name: "Message" });
  await expect.element(message).toHaveAccessibleDescription("Include a greeting.");
  expect(form.current?.checkValidity()).toBe(false);
  const height = message.element().clientHeight;
  const value = "Hi,\nThank you!\nBest,\nLee";
  await message.fill(value);
  expect(message.element().clientHeight).toBeGreaterThan(height);
  expect(form.current?.checkValidity()).toBe(true);
  expect(Object.fromEntries(new FormData(form.current!))).toEqual({
    author: "Lee",
    message: value,
  });
  await page.getByRole("button", { name: "Reset" }).click();
  await expect.element(message).toHaveValue("");
  await expect.poll(() => message.element().clientHeight).toBe(height);
});

test("responsive display hides the frame and restores the add-ons beside the field", async () => {
  await page.viewport(375, 600);

  const field = render(
    <TextArea
      aria-label="Notes"
      data-target
      display={{ base: "none", md: "block" }}
      insertAfter="Optional"
      insertBefore="Bio"
      paddingLeft="space0"
    />,
  );

  const prefix = page.getByText("Bio");
  const suffix = page.getByText("Optional");
  await expect.element(prefix).not.toBeVisible();
  await expect.element(suffix).not.toBeVisible();
  expect(field.parentElement!.getClientRects()).toHaveLength(0);

  await page.viewport(1024, 600);
  await expect.element(prefix).toBeVisible();
  await expect.element(suffix).toBeVisible();
  expect(computed(field, "padding-left")).toBe("0px");
  const bounds = field.getBoundingClientRect();
  expect(prefix.element().getBoundingClientRect().right).toBe(bounds.left);
  expect(suffix.element().getBoundingClientRect().left).toBe(bounds.right);
});

test("the frame fills its grid row until the first display override", async () => {
  await page.viewport(375, 600);

  const grid = render(
    <Box display="grid" gridAutoRows="150px">
      <TextArea aria-label="Default" />
      <TextArea aria-label="Object" display={{ md: "none" }} insertAfter="Optional" />
      <TextArea aria-label="Array" display={[null, null, "none"]} insertBefore="Bio" />
    </Box>,
  );

  const fields = Array.from(grid.querySelectorAll("textarea"));
  const frameHeights = () => fields.map((field) => field.parentElement!.clientHeight);
  expect(frameHeights()).toEqual([150, 150, 150]);
  expect(fields.map((field) => field.clientHeight)).toEqual([76, 76, 76]);

  await page.viewport(1024, 600);
  expect(frameHeights()).toEqual([150, 0, 0]);
});
