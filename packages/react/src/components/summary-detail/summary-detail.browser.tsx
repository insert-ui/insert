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
  useSummaryDetailState,
} from "./index.ts";

test("the heading and link stay independent of the labelled toggle", async () => {
  const row = createRef<HTMLDivElement>();
  const label = createRef<HTMLDivElement>();
  const trigger = createRef<HTMLButtonElement>();
  const panel = createRef<HTMLDivElement>();
  const click = vi.fn();
  const press = vi.fn();

  const root = render(
    <SummaryDetail baseId="call">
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
  expect(trigger.current).toHaveAttribute("aria-controls", "call");
  expect(panel.current).toHaveAttribute("id", "call");
  expect(panel.current).not.toBeVisible();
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
  expect(panel.current).not.toBeVisible();
  expect(trigger.current).toHaveFocus();
  expect(click).toHaveBeenCalledTimes(2);
  expect(press).toHaveBeenCalledTimes(2);
});

function Controlled() {
  const state = useSummaryDetailState({ baseId: "controlled" });
  const [visible, setVisible] = useState(false);

  function toggle() {
    setVisible(!visible);
  }

  return (
    <SummaryDetail baseId="ignored" state={{ ...state, toggle, visible }} visible>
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
  expect(toggle.element()).toHaveAttribute("aria-controls", "controlled");
  expect(toggle.element()).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.getByRole("button", { name: "Close" }).click();
  await expect.element(toggle).toHaveFocus();
  expect(document.getElementById("controlled")).not.toBeVisible();
  const external = page.getByRole("button", { name: "External" });
  await external.click();
  expect(document.getElementById("controlled")).toBeVisible();
  await external.click();
  await expect.element(external).toHaveFocus();
});

test("a disabled toggle leaves the open panel and its actions available", async () => {
  const action = vi.fn();
  render(
    <SummaryDetail visible>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton disabled />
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
    <SummaryDetail element="CALL" ref={ref} rowGap="space0" visible>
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

  for (const part of [root, ...root.querySelectorAll("[hidden]")]) {
    expect(computed(part, "display"), part.getAttribute("data-paste-element") ?? "").toBe("none");
  }
});
