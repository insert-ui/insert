import { Editor, loader } from "@monaco-editor/react";
import { nightOwl } from "./night-owl.ts";

if (!self.MonacoEnvironment?.getWorker && !self.MonacoEnvironment?.getWorkerUrl) {
  self.MonacoEnvironment = {
    ...self.MonacoEnvironment,
    getWorker(_, label) {
      switch (label) {
        case "typescript":
        case "javascript":
          return new Worker(
            new URL("monaco-editor/language/typescript/ts.worker.js", import.meta.url),
            { type: "module" },
          );
        case "json":
          return new Worker(
            new URL("monaco-editor/language/json/json.worker.js", import.meta.url),
            { type: "module" },
          );
        case "css":
        case "scss":
        case "less":
          return new Worker(new URL("monaco-editor/language/css/css.worker.js", import.meta.url), {
            type: "module",
          });
        case "html":
        case "handlebars":
        case "razor":
          return new Worker(
            new URL("monaco-editor/language/html/html.worker.js", import.meta.url),
            { type: "module" },
          );
        default:
          return new Worker(new URL("monaco-editor/editor/editor.worker.js", import.meta.url), {
            type: "module",
          });
      }
    },
  };
}

export async function loadEditor() {
  const monaco = await import("monaco-editor");

  loader.config({ monaco });

  const activeMonaco = await loader.init();

  activeMonaco.editor.defineTheme("insert-night-owl", nightOwl);

  return { default: Editor };
}
