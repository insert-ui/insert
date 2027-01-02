import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Anchor } from "../anchor/index.ts";
import { Button } from "../button/index.ts";
import { Heading } from "../heading/index.ts";
import {
  SummaryDetail,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  SummaryDetailContent,
} from "./index.ts";

test("the heading and link stay independent of the labelled toggle", async () => {
  const row = createRef<HTMLDivElement>();
  const label = createRef<HTMLDivElement>();
  const trigger = createRef<HTMLButtonElement>();
  const panel = createRef<HTMLDivElement>();
  const click = vi.fn();
  const press = vi.fn();

  const root = render(
    <SummaryDetail>
      <SummaryDetailHeading ref={row}>
        <SummaryDetailToggleButton onClick={click} onPress={press} ref={trigger} />
        <SummaryDetailHeadingContent ref={label}>
          <Heading as="h3" variant="heading50">
            Inbound call
          </Heading>
          <Anchor href="#transcript">View transcript</Anchor>
        </SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent display="flex" ref={panel} style={{ display: "grid" }}>
        John Doe
      </SummaryDetailContent>
    </SummaryDetail>,
  );

  expect(root).toHaveStyle({
    display: "flex",
    flexDirection: "column",
    rowGap: resolve("row-gap", lightTheme.spacings.space40),
  });
  expect(row.current).toHaveStyle({
    alignItems: "center",
    columnGap: resolve("column-gap", lightTheme.spacings.space40),
    display: "flex",
  });
  expect(trigger.current).toHaveAccessibleName("Inbound call View transcript");
  expect(trigger.current).toHaveAttribute("aria-labelledby", label.current?.id);
  expect(trigger.current).toHaveAttribute("aria-controls", panel.current?.id);

  expect(panel.current).toHaveAttribute("hidden", "until-found");
  await page.getByRole("heading", { level: 3, name: "Inbound call" }).click();
  expect(trigger.current).toHaveAttribute("aria-expanded", "false");
  await userEvent.tab({ shift: true });
  expect(trigger.current).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(panel.current).toHaveStyle({
    backgroundColor: "rgba(0, 0, 0, 0)",
    display: "grid",
    padding: "0px",
  });
  expect(trigger.current).toHaveAttribute("aria-expanded", "true");
  await userEvent.tab();
  await expect.element(page.getByRole("link")).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(panel.current).toBeVisible();
  await userEvent.tab({ shift: true });
  await userEvent.keyboard("[Space]");
  expect(panel.current).toHaveAttribute("hidden", "until-found");
  expect(trigger.current).toHaveFocus();
  expect(click).toHaveBeenCalledTimes(2);
  expect(press).toHaveBeenCalledTimes(2);
});

function Controlled() {
  const [visible, setVisible] = useState(false);

  function toggle() {
    setVisible(!visible);
  }

  return (
    <SummaryDetail isExpanded={visible} onExpandedChange={setVisible}>
      <SummaryDetailContent display="flex">
        <Button onPress={toggle}>Close</Button>
      </SummaryDetailContent>
      <SummaryDetailHeading>
        <SummaryDetailHeadingContent>Inbound call, Jan 11</SummaryDetailHeadingContent>
        <SummaryDetailToggleButton aria-label="Call details" />
      </SummaryDetailHeading>
      <Button onPress={toggle}>External</Button>
    </SummaryDetail>
  );
}

test("controlled state wins and focus returns only when the closing panel contains focus", async () => {
  render(<Controlled />);
  const toggle = page.getByRole("button", { name: "Call details" });
  expect(toggle.element()).not.toHaveAttribute("aria-labelledby");
  const panel = document.getElementById(toggle.element().getAttribute("aria-controls") ?? "");
  expect(toggle.element()).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.getByRole("button", { name: "Close" }).click();
  await expect.element(toggle).toHaveFocus();
  expect(panel).toHaveAttribute("hidden", "until-found");
  const external = page.getByRole("button", { name: "External" });
  await external.click();
  expect(panel).toBeVisible();
  await external.click();
  await expect.element(external).toHaveFocus();
});

test("a disabled toggle leaves the open panel and its actions available", async () => {
  const action = vi.fn();
  render(
    <SummaryDetail defaultExpanded>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton isDisabled />
        <SummaryDetailHeadingContent>Notes</SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent>
        <Button onPress={action}>Save</Button>
      </SummaryDetailContent>
    </SummaryDetail>,
  );
  const toggle = page.getByRole("button", { name: "Notes" });
  expect(toggle.element()).toBeDisabled();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Save" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(action).toHaveBeenCalledOnce();
  expect(toggle.element()).toHaveAttribute("aria-expanded", "true");
});

test("custom styles and element names apply to each part", async () => {
  const ref = createRef<HTMLDivElement>();

  const root = render(
    <SummaryDetail defaultExpanded element="CALL" ref={ref} rowGap="space0">
      <SummaryDetailHeading columnGap="space0" element="ROW">
        <SummaryDetailToggleButton
          _hover={{ backgroundColor: "colorBackgroundStrong" }}
          element="SHOW"
          width="sizeIcon50"
        />
        <SummaryDetailHeadingContent element="TITLE" width="sizeIcon90">
          Details
        </SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent element="PANEL" padding="space40">
        Agent
      </SummaryDetailContent>
    </SummaryDetail>,
  );

  expect(ref.current).toBe(root);
  expect(root).toHaveAttribute("data-paste-element", "CALL");
  expect(computed(root, "row-gap")).toBe("0px");
  expect(root.querySelector('[data-paste-element="ROW"]')).toHaveStyle({ columnGap: "0px" });
  expect(root.querySelector('[data-paste-element="TITLE"]')).toHaveStyle({
    width: resolve("width", lightTheme.sizings.sizeIcon90),
  });
  expect(root.querySelector('[data-paste-element="PANEL"]')).toHaveStyle({
    padding: resolve("padding", lightTheme.spacings.space40),
  });
  const button = page.getByRole("button");
  expect(button.element()).toHaveAttribute("data-paste-element", "SHOW");
  expect(computed(button.element(), "width")).toBe(resolve("width", lightTheme.sizings.sizeIcon50));
  await userEvent.hover(button);
  await expect
    .poll(() => computed(button.element(), "background-color"))
    .toBe(resolve("background-color", lightTheme.backgroundColors.colorBackgroundStrong));
});

test("display styles cannot expose hidden parts", () => {
  const root = render(
    <SummaryDetail display="grid" hidden>
      <SummaryDetailHeading display="grid" hidden>
        <SummaryDetailToggleButton display="flex" hidden />
        <SummaryDetailHeadingContent display="flex" hidden>
          Details
        </SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent display="grid">Hidden</SummaryDetailContent>
    </SummaryDetail>,
  );

  for (const part of [root, ...root.querySelectorAll('[hidden=""]')]) {
    expect(computed(part, "display"), part.getAttribute("data-paste-element") ?? "").toBe("none");
  }
});

test("responsive overrides keep the base layout and unrelated hover styles", async () => {
  await page.viewport(375, 600);

  const root = render(
    <SummaryDetail
      defaultExpanded
      display={{ md: "grid" }}
      flexDirection={{ md: "row" }}
      rowGap={{ md: "space60" }}
    >
      <SummaryDetailHeading columnGap={{ md: "space0" }}>
        <SummaryDetailToggleButton _hover={{ color: "colorText" }} width={{ md: "sizeIcon50" }} />
        <SummaryDetailHeadingContent width={{ md: "size10" }}>Call</SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent padding={{ md: "space40" }}>Agent</SummaryDetailContent>
    </SummaryDetail>,
  );

  const toggle = page.getByRole("button");
  const row = root.firstElementChild;
  const label = page.getByText("Call").element();
  const panel = page.getByText("Agent").element();
  const gap = resolve("row-gap", lightTheme.spacings.space40);
  expect(root).toHaveStyle({ display: "flex", flexDirection: "column", rowGap: gap });
  expect(row).toHaveStyle({ columnGap: gap });
  expect(toggle.element()).toHaveStyle({ width: resolve("width", lightTheme.sizings.sizeIcon30) });
  expect(label.getBoundingClientRect().right).toBe(root.getBoundingClientRect().right);
  expect(panel).toHaveStyle({ padding: "0px" });
  await userEvent.hover(toggle);
  await expect
    .poll(() => computed(toggle.element(), "background-color"))
    .toBe(resolve("background-color", lightTheme.backgroundColors.colorBackground));
  expect(computed(toggle.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorText),
  );

  await page.viewport(1024, 600);
  expect(root).toHaveStyle({
    display: "grid",
    flexDirection: "row",
    rowGap: resolve("row-gap", lightTheme.spacings.space60),
  });
  expect(row).toHaveStyle({ columnGap: "0px" });
  expect(toggle.element()).toHaveStyle({ width: resolve("width", lightTheme.sizings.sizeIcon50) });
  expect(label).toHaveStyle({ width: resolve("width", lightTheme.sizings.size10) });
  expect(panel).toHaveStyle({ padding: resolve("padding", lightTheme.spacings.space40) });
});

test.each(["colorTextWeaker", "colorText"] as const)(
  "the disabled chevron stays %s on hover",
  async (color) => {
    render(
      <SummaryDetail>
        <SummaryDetailHeading>
          <SummaryDetailToggleButton
            _disabled={color === "colorText" ? { color: "colorText" } : undefined}
            isDisabled
          />
          <SummaryDetailHeadingContent>History</SummaryDetailHeadingContent>
        </SummaryDetailHeading>
        <SummaryDetailContent>Call details</SummaryDetailContent>
      </SummaryDetail>,
    );

    const toggle = page.getByRole("button", { name: "History" });
    const icon = toggle.element().querySelector("svg");
    const expected = resolve("color", lightTheme.textColors[color]);
    expect(icon).toHaveStyle({ color: expected });
    await userEvent.hover(toggle);
    expect(icon).toHaveStyle({ color: expected });
    expect(toggle.element()).toHaveStyle({ backgroundColor: "rgba(0, 0, 0, 0)" });
  },
);

test("a translated Timeline label overrides the timestamp and identifies the panel", async () => {
  render(
    <SummaryDetail>
      <SummaryDetailHeading columnGap="space10">
        <SummaryDetailToggleButton aria-label="Afficher les détails" slot="trigger" />
        <SummaryDetailHeadingContent>Hier à 14 h</SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent>Appel entrant</SummaryDetailContent>
    </SummaryDetail>,
  );
  const trigger = page.getByRole("button", { name: "Afficher les détails" });
  await expect.element(page.getByText("Hier à 14 h")).toBeVisible();
  await trigger.click();
  await expect
    .element(page.getByRole("group", { name: "Afficher les détails" }))
    .toHaveTextContent("Appel entrant");
});
