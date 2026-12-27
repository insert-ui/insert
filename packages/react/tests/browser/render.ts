/// <reference types="vite/client" />
import type { JSX } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach } from "vitest";
import "./styles.css";

let root: Root | undefined;

export function render(element: JSX.Element) {
  const container = document.createElement("div");

  document.body.append(container);
  root = createRoot(container);
  flushSync(() => root?.render(element));

  const target = container.querySelector("[data-target]") ?? container.firstElementChild;

  if (!target) {
    throw new Error("Nothing rendered");
  }

  return target;
}

afterEach(() => {
  root?.unmount();
  document.body.replaceChildren();
});

/** The value Chromium computes for a CSS value on an unstyled element. */
export function resolve(property: string, value: string) {
  const probe = document.createElement("div");

  document.body.append(probe);
  probe.style.setProperty(property, value);

  const resolved = getComputedStyle(probe).getPropertyValue(property);

  probe.remove();

  return resolved;
}

export function computed(element: Element, property: string) {
  return getComputedStyle(element).getPropertyValue(property);
}
