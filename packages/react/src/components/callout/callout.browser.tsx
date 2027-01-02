import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Callout, CalloutHeading, CalloutText, CalloutList, CalloutListItem } from "./index.ts";

for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme })) {
  test.each([
    ["neutral", "Neutral", "colorTextNeutral"],
    ["error", "Error", "colorTextError"],
    ["warning", "Warning", "colorTextWarningStrong"],
    ["new", "New", "colorTextNew"],
    ["success", "Success", "colorTextSuccess"],
  ] as const)("%s in " + name, (variant, tone, color) => {
    const group = render(
      <div data-panda-theme={name}>
        <Callout i18nLabel={tone} variant={variant}>
          <CalloutHeading>Review</CalloutHeading>
          <CalloutText>Check the following.</CalloutText>
          <CalloutList as="ul">
            <CalloutListItem>Address</CalloutListItem>
          </CalloutList>
        </Callout>
        <Callout color="colorText" i18nLabel={tone} padding="space0" variant={variant} />
      </div>,
    );

    const message = group.children.item(0)!;
    const override = group.children.item(1)!;
    expect(computed(message, "display")).toBe("flex");
    expect(computed(message, "background-color")).toBe(
      resolve(
        "background-color",
        theme.backgroundColors[
          variant === "error" ? "colorBackgroundErrorWeakest" : "colorBackgroundBodyElevation"
        ],
      ),
    );
    expect(computed(message, "border-left-color")).toBe(
      resolve("color", theme.borderColors[`colorBorder${tone}Weak`]),
    );
    expect(computed(message, "border-left-width")).toBe(theme.borderWidths.borderWidth20);
    expect(computed(message, "color")).toBe(resolve("color", theme.textColors[color]));
    const svg = message.querySelectorAll("svg").item(0);
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(computed(svg, "color")).toBe(resolve("color", theme.textColors[`colorTextIcon${tone}`]));
    expect(message.querySelector("button,[role],[aria-live]")).toBeNull();
    expect(message.querySelector("h3")).toBeVisible();
    expect(computed(message.querySelectorAll("ul").item(0), "list-style-type")).toBe("disc");

    for (const part of message.querySelectorAll("h3,p,li")) {
      expect(computed(part, "color")).toBe(computed(message, "color"));
    }

    expect(computed(override, "color")).toBe(resolve("color", theme.textColors.colorText));
    expect(computed(override, "padding")).toBe("0px");
  });
}

test("the app controls dismissal and supplies both French labels", async () => {
  const onDismiss = vi.fn();
  const ref = createRef<HTMLDivElement>();

  const message = render(
    <Callout
      className="notice"
      element="NOTICE"
      i18nDismissLabel="Fermer"
      i18nLabel="Erreur"
      lang="fr"
      onDismiss={onDismiss}
      ref={ref}
      variant="error"
    >
      <CalloutHeading as="h2">Adresse manquante</CalloutHeading>
    </Callout>,
  );

  expect(ref.current).toBe(message);
  expect(message).toHaveClass("notice");
  expect(message).toHaveAttribute("data-paste-element", "NOTICE");
  expect(message.textContent).toBe("ErreurAdresse manquante");
  expect(message.querySelector("h2")).toBeVisible();
  const button = page.getByRole("button", { name: "Fermer" });
  await userEvent.tab();
  await expect.element(button).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(onDismiss).toHaveBeenCalledOnce();
  await userEvent.keyboard(" ");
  expect(onDismiss).toHaveBeenCalledTimes(2);
  await button.click();
  expect(onDismiss).toHaveBeenCalledTimes(3);
  expect(message).toBeVisible();
});

test.each(["status", "alert"] as const)("one text update in one %s region", async (role) => {
  function Update() {
    const [text, setText] = useState("Checking");

    return (
      <>
        <button onClick={() => setText("Complete")} type="button">
          Update
        </button>
        <Callout i18nLabel="Information" role={role} variant="neutral">
          <CalloutText>{text}</CalloutText>
        </Callout>
      </>
    );
  }

  render(<Update />);
  const region = page.getByRole(role).element();
  const changed = vi.fn();

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      changed(record.target.textContent);
    }
  });

  observer.observe(region, { characterData: true, childList: true, subtree: true });
  const update = page.getByRole("button");
  await update.click();
  observer.disconnect();
  expect(changed).toHaveBeenCalledExactlyOnceWith("Complete");
  expect(document.querySelectorAll('[role="status"],[role="alert"],[aria-live]')).toHaveLength(1);
  await expect.element(update).toHaveFocus();
});

test("list attributes, styles and events reach the native parts", async () => {
  const ref = createRef<HTMLOListElement>();
  const onClick = vi.fn();

  const root = render(
    <Callout i18nLabel="Success" marginY="space70" variant="success">
      <CalloutHeading fontWeight="fontWeightNormal">Added</CalloutHeading>
      <CalloutText style={{ fontWeight: 700 }}>Files</CalloutText>
      <CalloutList as="ol" ref={ref} rowGap="space0" start={2}>
        <CalloutListItem _hover={{ color: "colorTextWeak" }} onClick={onClick} value={4}>
          Contacts
        </CalloutListItem>
      </CalloutList>
    </Callout>,
  );

  expect(ref.current?.start).toBe(2);
  expect(computed(root, "margin-top")).toBe(resolve("margin-top", lightTheme.spacings.space70));
  expect(root.querySelector("h3")).toHaveStyle({ fontWeight: "400" });
  expect(root.querySelector("p")).toHaveStyle({ fontWeight: "700" });
  expect(ref.current).toHaveStyle({ listStyleType: "decimal", rowGap: "0px" });
  const item = page.getByRole("listitem");
  await item.click();
  expect(onClick).toHaveBeenCalledOnce();
  expect(item.element()).toHaveAttribute("value", "4");
  expect(computed(item.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextWeak),
  );
});

test("display overrides respect hidden on all parts", () => {
  const group = render(
    <div>
      <Callout display="grid" hidden i18nLabel="Warning" variant="warning" />
      <CalloutHeading display="block" hidden />
      <CalloutText display="block" hidden />
      <CalloutList as="ul" display="grid" hidden />
      <ul>
        <CalloutListItem display="block" hidden />
      </ul>
    </div>,
  );

  for (const part of group.querySelectorAll("[hidden]")) {
    expect(computed(part, "display")).toBe("none");
    part.setAttribute("hidden", "until-found");
    expect(computed(part, "display")).not.toBe("none");
  }
});
