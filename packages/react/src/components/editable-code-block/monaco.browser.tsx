import { loader } from "@monaco-editor/react";
import { expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "../../../browser-setup/render.ts";
import { EditableCodeBlock } from "./index.ts";

test("Night Owl and app callbacks use the editor already loaded by the app", async () => {
  const local = await import("monaco-editor");
  const defineTheme = vi.fn(local.editor.defineTheme);
  const app = { ...local, editor: { ...local.editor, defineTheme } };

  loader.config({ monaco: app });
  await loader.init();
  const beforeMount = vi.fn();
  const onMount = vi.fn();

  render(
    <EditableCodeBlock
      aria-label="Code"
      beforeMount={beforeMount}
      height={240}
      i18nLoadingLabel="Preparing"
      onMount={onMount}
    />,
  );
  await expect.element(page.getByRole("textbox", { name: "Code" })).toBeVisible();
  expect(defineTheme).toHaveBeenCalledWith("insert-night-owl", expect.anything());
  expect(beforeMount.mock.calls[0]?.[0]).toBe(app);
  expect(onMount.mock.calls[0]?.[1]).toBe(app);
}, 20_000);
