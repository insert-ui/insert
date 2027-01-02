import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Label } from "../label/index.ts";
import { FilePicker, FilePickerButton } from "./index.ts";

test("the named input validates, submits every file and clears the selection on reset", async () => {
  const input = createRef<HTMLInputElement>();
  const change = vi.fn();

  const form = render(
    <form>
      <Label htmlFor="proof">Proof</Label>
      <FilePicker
        accept=".pdf"
        aria-describedby="help"
        i18nNoSelectionText="No file uploaded"
        id="proof"
        multiple
        name="evidence"
        onChange={(event) => change(event.currentTarget.files?.length)}
        ref={input}
        required
      >
        <FilePickerButton variant="secondary">Choose</FilePickerButton>
      </FilePicker>
      <span id="help">Use PDF</span>
      <button type="reset">Clear</button>
    </form>,
  );

  const field = input.current!;
  expect(field).toHaveAccessibleName("Proof Choose");
  expect(field).toHaveAccessibleDescription("Use PDF No file uploaded");
  expect(field.accept).toBe(".pdf");
  expect(field.validity.valueMissing).toBe(true);
  await userEvent.keyboard("{Tab}");
  expect(field).toHaveFocus();
  expect(computed(form.querySelector('[data-paste-element="FILEPICKER"]')!, "box-shadow")).toBe(
    resolve("box-shadow", lightTheme.boxShadows.shadowFocus),
  );
  await userEvent.upload(field, [new File(["a"], "one.pdf"), new File(["b"], "two.pdf")]);
  expect(change).toHaveBeenCalledExactlyOnceWith(2);
  expect(field).toHaveAccessibleDescription("Use PDF one.pdf, two.pdf");
  expect(field.validity.valid).toBe(true);
  expect(new FormData(field.form!).getAll("evidence")).toEqual(Array.from(field.files!));
  await page.getByText("Clear").click();
  await expect.element(page.getByText("No file uploaded")).toBeVisible();
  expect(field.validity.valueMissing).toBe(true);
});

test("a translated field reports errors and restores its empty text after clearing", async () => {
  const input = createRef<HTMLInputElement>();
  render(
    <>
      <FilePicker
        aria-describedby="error"
        aria-invalid="true"
        aria-label="Foto"
        i18nNoSelectionText="Sin archivo"
        ref={input}
      >
        <FilePickerButton>Elegir</FilePickerButton>
      </FilePicker>
      <span id="error">Usa PNG</span>
    </>,
  );
  const field = input.current!;
  expect(field).toHaveAccessibleDescription("Usa PNG Sin archivo");
  expect(field).toHaveAttribute("aria-invalid", "true");
  await userEvent.upload(field, new File([], "Sin archivo"));
  expect(computed(page.getByText("Sin archivo").element(), "font-style")).toBe("normal");
  await userEvent.upload(field, []);
  expect(computed(page.getByText("Sin archivo").element(), "font-style")).toBe("italic");
});

test("disabled and hidden fields skip keyboard focus even with a display override", async () => {
  const group = render(
    <div>
      <FilePicker disabled i18nNoSelectionText="No file uploaded">
        <FilePickerButton variant="secondary">Disabled</FilePickerButton>
      </FilePicker>
      <FilePicker
        display={{ base: "block", md: "flex" }}
        hidden
        i18nNoSelectionText="No file uploaded"
      >
        <FilePickerButton>Hidden</FilePickerButton>
      </FilePicker>
      <FilePickerButton display="inline-flex" hidden>
        Hidden action
      </FilePickerButton>
      <button type="button">Next</button>
    </div>,
  );

  expect(group.querySelector("input")).toBeDisabled();
  expect(computed(group.firstElementChild!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackground),
  );

  for (const width of [375, 1100]) {
    await page.viewport(width, 600);
    expect(computed(group.children[1]!, "display")).toBe("none");
    expect(computed(group.children[2]!, "display")).toBe("none");
  }

  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByText("Next")).toHaveFocus();
});

test("style props and element names apply to the field and its action", async () => {
  const action = createRef<HTMLSpanElement>();

  const field = render(
    <FilePicker
      className="music"
      display={{ base: "block", md: "flex" }}
      element="SONG"
      i18nNoSelectionText="No file uploaded"
      padding="space0"
    >
      <FilePickerButton
        paddingX="space0"
        paddingY="space0"
        ref={action}
        style={{ fontWeight: 800 }}
      >
        Browse
      </FilePickerButton>
    </FilePicker>,
  );

  expect(field).toHaveClass("music");
  expect(action.current?.tagName).toBe("SPAN");
  expect(field.querySelectorAll("button, input")).toHaveLength(1);
  expect(field).toHaveAttribute("data-paste-element", "SONG");
  expect(action.current).toHaveAttribute("data-paste-element", "SONG_BUTTON");
  expect(page.getByText("No file uploaded").element()).toHaveAttribute(
    "data-paste-element",
    "SONG_TEXT",
  );
  expect(computed(field, "padding")).toBe("0px");
  expect(computed(action.current!, "padding")).toBe("0px");
  expect(computed(action.current!, "font-weight")).toBe("800");
  await page.viewport(375, 600);
  expect(computed(field, "display")).toBe("block");
  await page.viewport(1100, 600);
  expect(computed(field, "display")).toBe("flex");
});
