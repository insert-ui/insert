import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { userEvent, page } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import {
  FileUploader,
  FileUploaderLabel,
  FileUploaderHelpText,
  FileUploaderDropzone,
  FileUploaderDropzoneText,
  FileUploaderErrorText,
  FileUploaderItemsList,
  FileUploaderItem,
  FileUploaderItemTitle,
  FileUploaderItemDescription,
} from "./index.ts";

test("the named input keeps multiple files for submission and reset", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();

  const form = render(
    <form>
      <FileUploader name="photos" required>
        <FileUploaderLabel>Fotos</FileUploaderLabel>
        <FileUploaderHelpText>Solo PNG</FileUploaderHelpText>
        <FileUploaderDropzone
          acceptedMimeTypes={["image/png", "image/jpeg"]}
          multiple
          onInputChange={(event) => change(event.currentTarget.files?.length)}
          ref={ref}
        >
          <FileUploaderDropzoneText>Elegir</FileUploaderDropzoneText>
        </FileUploaderDropzone>
      </FileUploader>
      <button type="reset">Borrar</button>
    </form>,
  );

  const input = ref.current!;
  expect(input).toHaveAccessibleName("Fotos");
  expect(input).toHaveAccessibleDescription("Solo PNG Elegir");
  expect(input.accept).toBe("image/png,image/jpeg");
  expect(input.validity.valueMissing).toBe(true);
  await userEvent.keyboard("{Tab}");
  expect(input).toHaveFocus();
  expect(computed(input.parentElement!, "box-shadow")).toBe(
    resolve("box-shadow", lightTheme.boxShadows.shadowFocus),
  );
  await userEvent.upload(input, [
    new File(["a"], "a.png", { type: "image/png" }),
    new File(["b"], "b.png", { type: "image/png" }),
  ]);
  expect(change).toHaveBeenCalledExactlyOnceWith(2);
  expect(new FormData(input.form!).getAll("photos")).toEqual(Array.from(input.files!));
  await page.getByText("Borrar").click();
  expect(input.validity.valueMissing).toBe(true);
  expect(form).toContainElement(input);
});

test("the visible zone follows keyboard focus and native and app validation", async () => {
  const field = render(
    <FileUploader name="files" required>
      <FileUploaderLabel>Files</FileUploaderLabel>
      <FileUploaderDropzone
        _focus={{ paddingRight: "space30" }}
        _focusVisible={{ paddingBottom: "space40" }}
        _invalid={{ paddingLeft: "space60" }}
        acceptedMimeTypes={[]}
      />
    </FileUploader>,
  );

  const input = field.querySelector("input")!;
  const zone = input.parentElement!;
  expect(computed(zone, "padding-left")).toBe("20px");
  await userEvent.tab();
  expect(computed(zone, "padding-right")).toBe("8px");
  expect(computed(zone, "padding-bottom")).toBe("12px");
  await userEvent.upload(input, new File(["local"], "report.pdf"));
  expect(computed(zone, "padding-left")).toBe("16px");
});

test("browse-only fields reject drops without replacing the native selection", async () => {
  const over = vi.fn();

  const field = render(
    <FileUploader name="files">
      <FileUploaderLabel>Files</FileUploaderLabel>
      <FileUploaderDropzone acceptedMimeTypes={[]} onDragOver={over} />
    </FileUploader>,
  );

  const input = field.querySelector("input")!;
  const zone = input.parentElement!;
  await userEvent.upload(input, new File(["local"], "chosen.pdf"));
  await userEvent.hover(field.querySelector("label")!);
  const idle = computed(zone, "background-color");
  const dataTransfer = new DataTransfer();
  const effect = vi.spyOn(dataTransfer, "dropEffect", "set");
  dataTransfer.items.add(new File(["local"], "dropped.pdf"));

  for (const type of ["dragenter", "dragover", "drop"]) {
    expect(
      input.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer })),
    ).toBe(false);
    expect(effect).toHaveBeenCalledWith("none");
    await new Promise(requestAnimationFrame);
    expect(computed(zone, "background-color")).toBe(idle);
  }

  expect(over).toHaveBeenCalledOnce();
  expect(input.files?.[0]?.name).toBe("chosen.pdf");
});

test("disabled fields block hover, drops and removal", async () => {
  const action = vi.fn();

  const field = render(
    <FileUploader disabled name="files">
      <FileUploaderLabel>Files</FileUploaderLabel>
      <FileUploaderDropzone
        _disabled={{ paddingTop: "space60" }}
        _hover={{ paddingBottom: "space0" }}
        acceptedMimeTypes={[]}
        onDrop={action}
      />
      <FileUploaderItemsList>
        <FileUploaderItem i18nButtonText="Remove" onButtonClick={action} />
      </FileUploaderItemsList>
    </FileUploader>,
  );

  const input = field.querySelector("input")!;
  expect(input).toBeDisabled();
  await userEvent.hover(input.parentElement!);
  expect(input.parentElement!.matches(":hover")).toBe(true);
  expect(computed(input.parentElement!, "padding-top")).toBe("20px");
  expect(computed(input.parentElement!, "padding-bottom")).toBe("16px");
  const dataTransfer = new DataTransfer();
  const effect = vi.spyOn(dataTransfer, "dropEffect", "set");
  expect(field.querySelector("button")).toBeDisabled();
  expect(
    input.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer })),
  ).toBe(false);
  expect(effect).toHaveBeenCalledWith("none");
  expect(action).not.toHaveBeenCalled();
});

test("translated errors and progress identify the affected files and actions", async () => {
  const remove = vi.fn();

  const field = render(
    <FileUploader name="files">
      <FileUploaderLabel>Archivos</FileUploaderLabel>
      <FileUploaderDropzone
        _invalid={{ marginLeft: "space60" }}
        acceptedMimeTypes={[]}
        aria-invalid
        className="zone"
        padding="space0"
      />
      <FileUploaderErrorText>Falló la carga</FileUploaderErrorText>
      <FileUploaderItemsList rowGap="space0">
        <FileUploaderItem
          i18nButtonText="Quitar foto"
          i18nErrorText="Error de carga"
          onButtonClick={remove}
          padding="space0"
          variant="error"
        >
          <FileUploaderItemTitle>foto.png</FileUploaderItemTitle>
          <FileUploaderItemDescription>Demasiado grande</FileUploaderItemDescription>
        </FileUploaderItem>
        <FileUploaderItem
          i18nButtonText="Cancelar carga"
          i18nLoadingText="Cargando"
          variant="loading"
        />
      </FileUploaderItemsList>
    </FileUploader>,
  );

  expect(field.querySelector("input")).toHaveAccessibleDescription("Falló la carga");
  expect(computed(field.querySelector(".zone")!, "margin-left")).toBe("20px");
  expect(computed(field.querySelector(".zone")!, "padding")).toBe("0px");
  expect(computed(field.querySelector("li")!, "padding")).toBe("0px");
  expect(computed(field.querySelector("ul")!, "row-gap")).toBe("0px");
  await expect.element(page.getByRole("img", { name: "Error de carga" })).toBeVisible();
  await expect.element(page.getByRole("img", { name: "Cargando" })).toBeVisible();
  await userEvent.keyboard("{Tab}{Tab}{Enter}");
  expect(remove).toHaveBeenCalledOnce();
});

test("hidden overrides the layout of each visible part", () => {
  const field = render(
    <FileUploader name="files">
      <FileUploaderLabel hidden>Files</FileUploaderLabel>
      <FileUploaderHelpText hidden>Help</FileUploaderHelpText>
      <FileUploaderDropzone acceptedMimeTypes={[]} hidden />
      <FileUploaderErrorText hidden>Error</FileUploaderErrorText>
      <FileUploaderItemsList hidden>
        <FileUploaderItem hidden i18nButtonText="Remove" />
      </FileUploaderItemsList>
    </FileUploader>,
  );

  for (const part of field.querySelectorAll("[hidden]")) {
    expect(computed(part, "display")).toBe("none");
  }
});

test("drag feedback clears after a drop and preserves responsive overrides", async () => {
  const drop = vi.fn();

  const field = render(
    <FileUploader name="reports">
      <FileUploaderLabel>Reports</FileUploaderLabel>
      <FileUploaderDropzone
        acceptedMimeTypes={[]}
        borderRadius={["borderRadius0", "borderRadius30"]}
        onDrop={(event) => drop(event.dataTransfer.files[0]?.name)}
        style={{ fontWeight: 800 }}
      >
        <FileUploaderDropzoneText>Browse</FileUploaderDropzoneText>
      </FileUploaderDropzone>
    </FileUploader>,
  );

  const input = field.querySelector("input")!;
  const zone = input.parentElement!;
  await page.viewport(375, 600);
  expect(computed(zone, "border-radius")).toBe("0px");
  await page.viewport(1100, 600);
  expect(computed(zone, "border-radius")).not.toBe("0px");
  expect(computed(zone, "font-weight")).toBe("800");
  await userEvent.hover(field.querySelector("label")!);
  const idle = computed(zone, "background-color");
  const dataTransfer = new DataTransfer();
  const effect = vi.spyOn(dataTransfer, "dropEffect", "set");
  dataTransfer.items.add(new File(["local"], "report.pdf"));

  for (const type of ["dragenter", "dragover"]) {
    input.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }));
    await expect.poll(() => computed(zone, "background-color")).not.toBe(idle);
  }

  input.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer }));
  await expect.poll(() => computed(zone, "background-color")).toBe(idle);
  expect(effect).toHaveBeenCalledWith("copy");
  expect(drop).toHaveBeenCalledExactlyOnceWith("report.pdf");
});
