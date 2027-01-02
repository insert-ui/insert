import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Input } from "../input/index.ts";
import { Option, Select } from "../select/index.ts";
import { TextArea } from "../textarea/index.ts";
import { HelpText } from "./index.ts";

for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme })) {
  test.each([
    ["default", "colorTextWeak", false],
    ["error", "colorTextError", true],
    ["error_inverse", "colorTextErrorWeak", true],
    ["inverse", "colorTextInverseWeaker", false],
    ["success", "colorTextSuccess", true],
    ["warning", "colorTextWarning", true],
  ] as const)("%s in " + name, (variant, color, hasIcon) => {
    const row = render(
      <div data-panda-theme={name}>
        <HelpText variant={variant}>Message</HelpText>
        <HelpText color="colorText" marginTop="space0" variant={variant}>
          Override
        </HelpText>
      </div>,
    );

    const messages = row.querySelectorAll("div");
    const message = messages.item(0);
    const override = messages.item(1);
    expect(computed(message, "color")).toBe(resolve("color", theme.textColors[color]));
    expect(computed(message, "margin-top")).toBe(resolve("margin-top", theme.spacings.space30));
    expect(computed(message, "column-gap")).toBe(resolve("column-gap", theme.spacings.space20));
    expect(computed(message, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize30));
    expect(computed(message, "line-height")).toBe(
      resolve("line-height", theme.lineHeights.lineHeight30),
    );
    expect(message).toHaveAttribute("data-paste-element", "HELP_TEXT");
    expect(message.querySelectorAll("svg")).toHaveLength(hasIcon ? 1 : 0);

    if (hasIcon) {
      expect(message.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
      expect(computed(message.querySelectorAll("span").item(0), "flex-shrink")).toBe("0");
    }

    expect(computed(override, "color")).toBe(resolve("color", theme.textColors.colorText));
    expect(computed(override, "margin-top")).toBe("0px");
  });
}

test("descriptions reach the controls and errors retain the original advice", async () => {
  const ref = createRef<HTMLDivElement>();
  const onFocus = vi.fn();
  render(
    <div>
      <Input aria-describedby="email" aria-label="Email" hasError type="email" />
      <HelpText
        className="notice"
        element="EMAIL"
        id="email"
        onFocus={onFocus}
        ref={ref}
        style={{ fontWeight: 700 }}
        variant="error"
      >
        Enter a valid email. <a href="#email">Use your work address.</a>
      </HelpText>
      <Select aria-describedby="product" aria-label="Product">
        <Option value="sms">SMS</Option>
      </Select>
      <HelpText id="product">Choose a product.</HelpText>
      <TextArea aria-describedby="message" aria-label="Message" />
      <HelpText id="message">Enter 120 characters.</HelpText>
      <HelpText hidden>Old error</HelpText>
    </div>,
  );
  await userEvent.tab();
  const email = page.getByRole("textbox", { name: "Email" });
  await expect.element(email).toHaveFocus();
  await expect.element(email).toHaveAttribute("aria-invalid", "true");
  await expect
    .element(email)
    .toHaveAccessibleDescription("Enter a valid email. Use your work address.");
  await userEvent.tab();
  expect(onFocus).toHaveBeenCalledOnce();
  expect(ref.current).toHaveClass("notice");
  expect(ref.current).toHaveAttribute("data-paste-element", "EMAIL");
  expect(ref.current).toHaveStyle({ fontWeight: "700" });
  await expect.element(page.getByRole("combobox")).toHaveAccessibleDescription("Choose a product.");
  await expect
    .element(page.getByRole("textbox", { name: "Message" }))
    .toHaveAccessibleDescription("Enter 120 characters.");
  await expect.element(page.getByText("Old error")).not.toBeVisible();
});
