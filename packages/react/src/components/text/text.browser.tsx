import { expect, test } from "vitest";
import { computed, render, resolve } from "../../../tests/browser/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Text } from "./index.ts";

const { space40 } = lightTheme.spacings;

test("style props replace Text defaults and browser defaults", () => {
  const text = render(
    <Text as="h2" color="colorTextLink" paddingX="space40">
      Heading
    </Text>,
  );

  expect(computed(text, "color")).toBe(resolve("color", lightTheme.textColors.colorTextLink));
  expect(computed(text, "font-size")).toBe(resolve("font-size", lightTheme.fontSizes.fontSize30));
  expect(computed(text, "margin-top")).toBe("0px");
  expect(computed(text, "padding-left")).toBe(resolve("padding-left", space40));
});

test.each([
  {
    color: lightTheme.textColors.colorText,
    element: <Text data-target />,
    name: "light by default",
  },
  {
    color: darkTheme.textColors.colorText,
    element: (
      <div data-panda-theme="dark">
        <Text data-target />
      </div>
    ),
    name: "dark in a dark container",
  },
  {
    color: lightTheme.textColors.colorText,
    element: (
      <div data-panda-theme="dark">
        <div data-panda-theme="light">
          <Text data-target />
        </div>
      </div>
    ),
    name: "light inside dark",
  },
  {
    color: "rgb(1 2 3)",
    element: (
      <div data-panda-theme="brand">
        <Text data-target />
      </div>
    ),
    name: "a custom theme",
  },
])("theme: $name", ({ color, element }) => {
  expect(computed(render(element), "color")).toBe(resolve("color", color));
});
