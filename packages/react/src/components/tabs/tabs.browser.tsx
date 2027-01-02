import { I18nProvider } from "react-aria-components/I18nProvider";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { renderToString } from "react-dom/server";
import { createRef, useState } from "react";
import { CodeBlockTab, CodeBlockTabPanel } from "../code-block/index.ts";
import { computed, render } from "../../../browser-setup/render.ts";
import { Tab, TabList, type TabListProps, TabPanel, TabPanels, Tabs } from "./index.ts";

test("keyboard selection links explicit IDs, skips disabled tabs and hides mounted flex panels", async () => {
  const ref = createRef<HTMLDivElement>();
  const click = vi.fn();
  const press = vi.fn();
  render(
    <Tabs>
      <TabList aria-label="Languages">
        <Tab id="js" ref={ref}>
          JavaScript
        </Tab>
        <Tab id="py" isDisabled>
          Python
        </Tab>
        <Tab id="rb" onClick={click} onPress={press}>
          Ruby
        </Tab>
      </TabList>
      <TabPanels>
        <TabPanel display="flex" id="rb" style={{ display: "flex" }}>
          puts
        </TabPanel>
        <TabPanel id="py">print</TabPanel>
        <TabPanel id="js">console.log</TabPanel>
      </TabPanels>
    </Tabs>,
  );
  const panel = page.getByRole("tabpanel");
  await expect.element(panel).toHaveAccessibleName("JavaScript");
  expect(ref.current?.getAttribute("aria-controls")).toBe(panel.element().id);
  await expect.element(page.getByText("puts")).not.toBeVisible();
  await userEvent.keyboard("{Tab}{ArrowRight}");
  await expect.element(page.getByRole("tab", { name: "Ruby" })).toHaveFocus();
  await expect.element(panel).toHaveTextContent("puts");
  await userEvent.keyboard("{Home}");
  await expect.element(panel).toHaveTextContent("console.log");
  await page.getByRole("tab", { name: "Ruby" }).click();
  expect(click).toHaveBeenCalledOnce();
  expect(press).toHaveBeenCalledOnce();
});

function Demo() {
  const [selected, setSelected] = useState<string | number>("one");

  return (
    <Tabs
      keyboardActivation="manual"
      onSelectionChange={setSelected}
      orientation="vertical"
      selectedKey={selected}
    >
      <TabList aria-label="Code">
        <Tab id="one">One</Tab>
        <Tab id="two">Two</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="one">A</TabPanel>
        <TabPanel id="two">
          <button onClick={() => setSelected("one")} type="button">
            Back
          </button>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
}

test("manual vertical selection and application state share the selected key", async () => {
  render(<Demo />);
  await userEvent.keyboard("{Tab}{ArrowDown}");
  await expect.element(page.getByRole("tab", { name: "Two" })).toHaveFocus();
  await expect.element(page.getByRole("tabpanel")).toHaveTextContent("A");
  await userEvent.keyboard("{Enter}");
  await page.getByRole("button", { name: "Back" }).click();
  await expect.element(page.getByRole("tabpanel")).toHaveTextContent("A");
});

test.each(["ltr", "rtl"])("overflow preserves browsing on resize in %s", async (dir) => {
  const names = ["JavaScript", "Ruby", "Python", "C#", "Java", "Go", "TypeScript"];

  const root = render(
    <Tabs data-target defaultSelectedKey="TypeScript" dir={dir} style={{ width: 215 }}>
      <TabList aria-label="Languages">
        {names.map((name) => (
          <Tab id={name} key={name}>
            {name}
          </Tab>
        ))}
      </TabList>
      <TabPanels>
        {names.map((name) => (
          <TabPanel id={name} key={name}>
            {name}
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>,
  );

  const list = page.getByRole("tablist").element();

  const visible = () => {
    const selected = page.getByRole("tab", { selected: true }).element().getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    expect(selected.left).toBeGreaterThanOrEqual(bounds.left - 1);
    expect(selected.right).toBeLessThanOrEqual(bounds.right + 1);
  };

  await vi.waitFor(visible);
  expect(computed(list, "scroll-padding-inline-start")).not.toBe("auto");
  await vi.waitFor(() => expect(root.querySelector("button")).toBeTruthy());
  const back = root.querySelectorAll("button")[dir === "rtl" ? 1 : 0]!;
  back.click();
  await vi.waitFor(() =>
    expect(Math.abs(list.scrollLeft)).toBeLessThan(list.scrollWidth - list.clientWidth - 10),
  );
  list.scrollLeft = 0;
  await vi.waitFor(() => expect(computed(back, "visibility")).toBe("hidden"));
  root.setAttribute("style", "width: 200px");
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  expect(Math.abs(list.scrollLeft)).toBe(0);
  await expect.element(page.getByRole("tabpanel")).toHaveTextContent("TypeScript");
  await userEvent.keyboard("{Tab}{Home}");
  await expect.element(page.getByRole("tab", { name: "JavaScript" })).toHaveFocus();
  await vi.waitFor(visible);
  await userEvent.keyboard("{End}");
  await expect.element(page.getByRole("tab", { name: "TypeScript" })).toHaveFocus();
  await vi.waitFor(visible);
});

test("native hidden overrides inline display and until-found can be revealed", () => {
  const style = { display: "flex" };

  const root = render(
    <Tabs data-target hidden style={style}>
      <TabList aria-label="Files" hidden style={style}>
        <Tab hidden id="files" style={style}>
          Files
        </Tab>
      </TabList>
      <TabPanels hidden style={style}>
        <TabPanel hidden id="files" style={style}>
          Reports
        </TabPanel>
      </TabPanels>
    </Tabs>,
  );

  const parts = [root, ...root.querySelectorAll("[hidden]")];
  expect(parts).toHaveLength(5);
  const list = root.querySelector('[role="tablist"]')!;
  const frame = list.parentElement!;
  expect(computed(frame, "display")).toBe("none");

  for (const part of parts) {
    expect(computed(part, "display")).toBe("none");
    part.removeAttribute("style");

    for (const value of ["until-found", "Until-Found", "UNTIL-FOUND"]) {
      part.setAttribute("hidden", value);
      expect(computed(part, "display")).not.toBe("none");

      if (part === list) {
        expect(computed(frame, "display")).toBe("flex");
      }
    }

    part.removeAttribute("hidden");
    expect(computed(part, "display")).not.toBe("none");
  }

  expect(computed(frame, "display")).toBe("flex");
  expect(root.querySelector('[role="tab"]')!.getBoundingClientRect().width).toBeGreaterThan(0);
});

test("RTL arrows loop and skip disabled tabs", async () => {
  render(
    <I18nProvider locale="ar">
      <Tabs dir="rtl" shouldFocusWrap>
        <TabList aria-label="Files">
          <Tab id="docs">Files</Tab>
          <Tab id="images" isDisabled>
            Images
          </Tab>
          <Tab id="audio">Audio</Tab>
        </TabList>
        <TabPanels>
          <TabPanel id="docs">Docs</TabPanel>
          <TabPanel id="images">Photos</TabPanel>
          <TabPanel id="audio">Songs</TabPanel>
        </TabPanels>
      </Tabs>
    </I18nProvider>,
  );
  page.getByRole("tab", { name: "Files" }).element().focus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(page.getByRole("tab", { name: "Audio" })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(page.getByRole("tab", { name: "Files" })).toHaveFocus();
  await expect.element(page.getByRole("tabpanel")).toHaveTextContent("Docs");
});

test.each(["fitted", "full_width", "inverse", "inverse_fitted", "inverse_full_width"] as const)(
  "%s applies selection styles and accepts consumer overrides",
  async (variant) => {
    const root = render(
      <Tabs data-target variant={variant}>
        <TabList aria-label="Code" columnGap="space0">
          <Tab className="language" fontWeight="fontWeightBold" id="js">
            JS
          </Tab>
          <Tab id="ts">TypeScript</Tab>
        </TabList>
        <TabPanels paddingTop="space20">
          <TabPanel id="js" paddingTop="space0">
            A
          </TabPanel>
          <TabPanel id="ts">B</TabPanel>
        </TabPanels>
      </Tabs>,
    );

    const list = page.getByRole("tablist").element();
    const first = root.querySelector(".language")!;
    const last = page.getByRole("tab", { name: "TypeScript" });
    expect(computed(list, "column-gap")).toBe("0px");
    expect(computed(first, "font-weight")).toBe("700");
    expect(computed(page.getByRole("tabpanel").element(), "padding-top")).toBe("0px");
    expect(computed(first, "background-color")).not.toBe("rgba(0, 0, 0, 0)");

    if (variant !== "inverse") {
      expect(first.getBoundingClientRect().width).toBeCloseTo(
        last.element().getBoundingClientRect().width,
        0,
      );
    }

    page.getByRole("tab", { name: "JS" }).element().focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(last).toHaveFocus();
    expect(computed(last.element(), "box-shadow")).not.toBe("none");
    expect(computed(first, "background-color")).toBe("rgba(0, 0, 0, 0)");
  },
);

test("disabled keys and no wrapping restrict keyboard navigation", async () => {
  const change = vi.fn();
  render(
    <Tabs
      defaultSelectedKey="a"
      disabledKeys={["b"]}
      onSelectionChange={change}
      shouldFocusWrap={false}
    >
      <TabList aria-label="Files">
        <Tab id="a">Documents</Tab>
        <Tab id="b">Images</Tab>
        <Tab id="c">Audio</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="a">Reports</TabPanel>
        <TabPanel id="b">Photos</TabPanel>
        <TabPanel id="c">Songs</TabPanel>
      </TabPanels>
    </Tabs>,
  );
  const first = page.getByRole("tab", { name: "Documents" });
  first.element().focus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(first).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(page.getByRole("tab", { name: "Audio" })).toHaveFocus();
  expect(change).toHaveBeenLastCalledWith("c");
});

test("collection renderers preserve styles, names, refs and React Aria state", async () => {
  const items = [
    { key: 0, name: "Fotos" },
    { key: 2, name: "Vídeos" },
  ];

  const tabs = createRef<HTMLDivElement>();
  const list = createRef<HTMLDivElement>();
  const panels = createRef<HTMLDivElement>();
  const panel = createRef<HTMLDivElement>();
  const focus = vi.fn();
  const hover = vi.fn();
  render(
    <Tabs
      className={({ orientation }) => orientation}
      ref={tabs}
      render={(dom, { orientation }) => <div {...dom} data-axis={orientation} />}
      translate="2px"
    >
      {({ orientation }) => (
        <>
          <span id="media">Archivos</span>
          <TabList
            aria-labelledby="media"
            items={items}
            ref={list}
            render={(dom, { state }) => <div {...dom} data-count={state.collection.size} />}
            style={({ state }) => ({ opacity: state.selectedKey === 2 ? 0.9 : 1 })}
            translate="no"
          >
            {(item) => (
              <Tab
                className={({ isSelected }) => (isSelected ? "current" : "")}
                onFocus={focus}
                onHoverStart={hover}
                render={(dom, { isSelected }) =>
                  "href" in dom ? <a {...dom} /> : <div {...dom} data-current={isSelected} />
                }
              >
                {({ isSelected }) => (isSelected ? item.name + " ✓" : item.name)}
              </Tab>
            )}
          </TabList>
          <TabPanels
            items={items}
            ref={panels}
            render={(dom) => <div {...dom} data-axis={orientation} />}
          >
            {(item) => (
              <TabPanel
                ref={item.key === 2 ? panel : undefined}
                render={(dom, { isInert }) => <div {...dom} data-inactive={isInert} />}
                shouldForceMount={false}
              >
                {({ state }) => item.name + " " + state.selectedKey}
              </TabPanel>
            )}
          </TabPanels>
        </>
      )}
    </Tabs>,
  );
  const videos = page.getByRole("tab", { name: "Vídeos" });
  await videos.hover();
  expect(hover).toHaveBeenCalledOnce();
  await videos.click();
  expect(focus).toHaveBeenCalled();
  expect(tabs.current?.classList.contains("horizontal")).toBe(true);
  expect(getComputedStyle(tabs.current!).translate).toBe("2px");
  expect(tabs.current?.dataset.axis).toBe("horizontal");
  expect(list.current).toBe(page.getByRole("tablist", { name: "Archivos" }).element());
  expect(list.current?.getAttribute("translate")).toBe("no");
  expect(list.current?.dataset.count).toBe("2");
  expect(list.current?.style.opacity).toBe("0.9");
  expect(panels.current?.dataset.axis).toBe("horizontal");
  expect(panels.current?.childElementCount).toBe(1);
  expect(panel.current).toBe(page.getByRole("tabpanel", { name: "Vídeos ✓" }).element());
  expect(panel.current?.hasAttribute("value")).toBe(false);
  expect(panel.current?.textContent).toBe("Vídeos 2");
  expect(panel.current?.dataset.inactive).toBe("false");
  const current = page.getByRole("tab", { selected: true });
  await expect.element(current).toHaveClass("current");
  await expect.element(current).toHaveAttribute("data-current", "true");
  expect(computed(current.element(), "font-weight")).toBe("500");
});

test("a routed view retains the tab role and anchor attributes", async () => {
  const ref = createRef<HTMLAnchorElement>();
  render(
    <Tabs>
      <TabList aria-label="Vistas">
        <Tab href="/files" id="files" ref={ref} rel="noopener" target="_blank">
          Archivos
        </Tab>
      </TabList>
    </Tabs>,
  );
  const tab = page.getByRole("tab", { name: "Archivos" });
  expect(ref.current).toBe(tab.element());
  expect(tab.element().tagName).toBe("A");
  await expect.element(tab).toHaveAttribute("href", "/files");
  await expect.element(tab).toHaveAttribute("target", "_blank");
});

test("tab lists require an accessible name", () => {
  expectTypeOf<{ children: string }>().not.toExtend<TabListProps>();
});

test("static tabs and panels require explicit IDs before selection", () => {
  for (const part of [
    <Tab key="Tab">Voice</Tab>,
    <TabPanel key="TabPanel">Calls</TabPanel>,
    <CodeBlockTab key="CodeBlockTab">Ruby</CodeBlockTab>,
    <CodeBlockTabPanel key="CodeBlockTabPanel">puts</CodeBlockTabPanel>,
  ]) {
    expect(() => renderToString(part)).toThrow(/requires an id/);
  }
});
