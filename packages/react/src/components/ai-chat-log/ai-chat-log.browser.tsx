import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import {
  AIChatLog,
  AIChatEvent,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  AIChatMessageActionCard,
  AIChatMessageActionGroup,
  AIChatMessageSource,
  AIChatMessageSourceLink,
  AIChatMessageLoading,
  useAIChatLogger,
  AIChatLogger,
} from "./index.ts";

test("translated stop control identifies the answer and works from the keyboard", async () => {
  const stop = vi.fn();
  const body = createRef<HTMLDivElement>();

  const log = render(
    <AIChatLog aria-label="Ayuda">
      <AIChatMessage id="respuesta" variant="bot">
        <AIChatMessageAuthor>Asistente</AIChatMessageAuthor>
        <AIChatMessageBody ref={body}>
          <AIChatMessageLoading
            i18nAIScreenReaderText="respuesta de IA"
            i18nStopGeneratingLabel="Detener"
            onStopLoading={stop}
          />
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>,
  );

  const button = page.getByRole("button", { name: "Detener respuesta de IA" });
  expect(button.element().getAttribute("aria-controls")).toBe(body.current?.id);
  expect(body.current?.id).toBe("respuesta");
  expect(log.querySelector("svg")?.getBoundingClientRect().width).toBe(16);
  expect(log.querySelectorAll('[aria-busy="true"]')).toHaveLength(3);
  await userEvent.tab();
  await expect.element(button).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(stop).toHaveBeenCalledOnce();
});

test("events, citations and groups preserve semantics and hidden parts stay hidden", async () => {
  const log = render(
    <AIChatLog size="fullScreen">
      <AIChatEvent withSeparator>Hoy</AIChatEvent>
      <AIChatMessage variant="agent">
        <AIChatMessageAuthor avatarName="Ana Cruz">Ana</AIChatMessageAuthor>
        <AIChatMessageBody timestamp="12:00">
          Texto<AIChatMessageSource>1</AIChatMessageSource>
          <AIChatMessageSourceLink
            i18nExternalLinkLabel="Enlace externo"
            i18nSourceLabel="Fuente"
            number="1"
            url="https://example.com"
          >
            Referencia
          </AIChatMessageSourceLink>
        </AIChatMessageBody>
        <AIChatMessageActionGroup>
          <AIChatMessageActionCard aria-label="Opiniones" paddingY="space0">
            Votar
          </AIChatMessageActionCard>
        </AIChatMessageActionGroup>
      </AIChatMessage>
      <AIChatEvent hidden />
      <AIChatMessage hidden variant="user">
        <AIChatMessageAuthor hidden>Yo</AIChatMessageAuthor>
        <AIChatMessageBody hidden />
        <AIChatMessageLoading hidden />
        <AIChatMessageActionGroup hidden>
          <AIChatMessageActionCard aria-label="Oculto" hidden />
        </AIChatMessageActionGroup>
      </AIChatMessage>
    </AIChatLog>,
  );

  expect(log.querySelectorAll("hr")).toHaveLength(2);
  expect(log.textContent).toContain("AC");
  expect(log.textContent).toContain("12:00");
  expect(computed(page.getByRole("group", { name: "Opiniones" }).element(), "padding-top")).toBe(
    "0px",
  );
  await expect
    .element(page.getByRole("link", { name: "Fuente Enlace externo" }))
    .toHaveAttribute("href", "https://example.com");

  for (const part of log.querySelectorAll("[hidden]")) {
    expect(computed(part, "display")).toBe("none");
  }
});

test.each(["default", "fullScreen"] as const)(
  "user and agent bubbles use %s sizing and allow overrides",
  (size) => {
    const log = render(
      <AIChatLog size={size}>
        {(["user", "agent", "bot"] as const).map((variant) => (
          <AIChatMessage key={variant} variant={variant}>
            <AIChatMessageBody paddingX="space0">{variant}</AIChatMessageBody>
          </AIChatMessage>
        ))}
      </AIChatLog>,
    );

    expect(
      page.getByText("user", { exact: true }).element().getBoundingClientRect().right,
    ).toBeCloseTo(log.getBoundingClientRect().right);

    for (const name of ["user", "agent", "bot"]) {
      const body = page.getByText(name, { exact: true }).element();
      expect(computed(body, "max-width")).toBe(
        name === "bot" ? "100%" : size === "default" ? "260px" : "530px",
      );
      expect(computed(body, "padding-left")).toBe("0px");
    }
  },
);

test("a rich reply stays busy until the last character and runs each callback once", async () => {
  const start = vi.fn();
  const end = vi.fn();

  const body = render(
    <AIChatMessageBody animated onAnimationEnd={end} onAnimationStart={start}>
      Respuesta <strong>completa</strong>
    </AIChatMessageBody>,
  );

  expect(body.getAttribute("aria-busy")).toBe("true");
  await expect.poll(() => body.textContent).toBe("Respuesta completa");
  expect(body.hasAttribute("aria-busy")).toBe(false);
  expect(body.querySelector("strong")?.textContent).toBe("completa");
  expect(start).toHaveBeenCalledOnce();
  expect(end).toHaveBeenCalledOnce();
});

test("a selection in a formatted reply survives the end of typing", async () => {
  const tail = " more text".repeat(12);

  const body = render(
    <AIChatMessageBody animated>
      <strong>Selected</strong>
      {tail}
    </AIChatMessageBody>,
  );

  await expect.poll(() => body.querySelector("strong")?.textContent).toBe("Selected");
  expect(body.getAttribute("aria-busy")).toBe("true");
  const strong = body.querySelector("strong")!;
  const selection = window.getSelection()!;
  selection.selectAllChildren(strong);
  expect(selection.toString()).toBe("Selected");

  await expect.poll(() => body.hasAttribute("aria-busy"), { timeout: 4000 }).toBe(false);
  expect(body.textContent).toBe("Selected" + tail);
  expect(body.querySelector("strong")).toBe(strong);
  expect(selection.toString()).toBe("Selected");
});

test("reduced motion finishes a reply without typing", async () => {
  const session = cdp();
  await session.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });

  try {
    const end = vi.fn();

    const body = render(
      <AIChatMessageBody animated onAnimationEnd={end}>
        Complete
      </AIChatMessageBody>,
    );

    expect(body.textContent).toBe("Complete");
    expect(end).toHaveBeenCalledOnce();
  } finally {
    await session.send("Emulation.setEmulatedMedia", { features: [] });
  }
});

function History() {
  const { aiChats, clear, pop, push } = useAIChatLogger({
    content: <AIChatEvent>Inicio</AIChatEvent>,
    id: "first",
    variant: "agent",
  });

  return (
    <>
      <AIChatLogger aiChats={aiChats} aria-label="Ayuda" />
      <button
        onClick={() =>
          push({
            content: (
              <AIChatMessage variant="bot">
                <AIChatMessageBody>Hola</AIChatMessageBody>
              </AIChatMessage>
            ),
            variant: "bot",
          })
        }
        type="button"
      >
        Añadir
      </button>
      <button onClick={() => pop("first")} type="button">
        Quitar
      </button>
      <button onClick={clear} type="button">
        Borrar
      </button>
    </>
  );
}

test("a stable live region receives one reply and removes identified entries", async () => {
  render(<History />);
  const log = page.getByRole("log", { name: "Ayuda" }).element();
  await page.getByText("Añadir").click();
  expect(log.textContent).toBe("InicioHola");
  expect(log.getAttribute("aria-live")).toBe("polite");
  await page.getByText("Quitar").click();
  await expect.poll(() => log.textContent).toBe("Hola");
  await page.getByText("Borrar").click();
  await expect.poll(() => log.textContent).toBe("");
});
