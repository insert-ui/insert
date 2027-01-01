"use client";

import { useState, useSyncExternalStore } from "react";
import type { CombinationState } from "./keyboard-key-group.tsx";

export interface useKeyCombinationProps {
  disabled?: boolean;
  enablePressStyles?: boolean;
  keys: Array<string>;
  onCombinationPress: () => void;
}

export interface useKeyCombinationsProps {
  combinations: Array<Omit<useKeyCombinationProps, "enablePressStyles">>;
}

const modifiers = new Set(["alt", "altgraph", "control", "meta", "shift"]);

function createKeyboard() {
  const keysByCode = new Map<string, string>();
  let activeKeys: Array<string> = [];

  // macOS can omit letter keyups while Command stays down.
  function keepModifiers() {
    for (const [code, name] of keysByCode) {
      if (!modifiers.has(name)) {
        keysByCode.delete(code);
      }
    }
  }

  function subscribe(notify: () => void, combinations: useKeyCombinationsProps["combinations"]) {
    function down(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      const code = event.code || key;

      if (event.repeat) {
        return;
      }

      const commandHeld = activeKeys.includes("meta");
      const freshCommandKey = commandHeld && !modifiers.has(key);

      if (!freshCommandKey && keysByCode.has(code)) {
        return;
      }

      if (!freshCommandKey && activeKeys.includes(key)) {
        keysByCode.set(code, key);

        return;
      }

      if (commandHeld) {
        keepModifiers();
      }

      keysByCode.set(code, key);
      activeKeys = [...new Set(keysByCode.values())];
      notify();

      const match = combinations.find(({ keys }) => {
        if (keys.length !== activeKeys.length) {
          return false;
        }

        const names = keys.map((value) => value.toLowerCase());

        return activeKeys.every((name) => names.includes(name));
      });

      if (match && !match.disabled) {
        match.onCombinationPress();
      }
    }

    function clear() {
      keysByCode.clear();
      activeKeys = [];
      notify();
    }

    function up(event: KeyboardEvent) {
      const key = event.key.toLowerCase();

      if (!keysByCode.delete(event.code || key)) {
        return;
      }

      if (key === "meta") {
        keepModifiers();
      }

      activeKeys = [...new Set(keysByCode.values())];
      notify();
    }

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  }

  return { getSnapshot: () => activeKeys, subscribe };
}

export function useKeyCombinations({ combinations }: useKeyCombinationsProps) {
  const [keyboard] = useState(createKeyboard);

  const activeKeys = useSyncExternalStore(
    (notify) => keyboard.subscribe(notify, combinations),
    keyboard.getSnapshot,
    keyboard.getSnapshot,
  );

  return { activeKeys };
}

export function useKeyCombination({
  enablePressStyles,
  ...combination
}: useKeyCombinationProps): CombinationState & { activeKeys: Array<string> } {
  const { activeKeys } = useKeyCombinations({ combinations: [combination] });

  return { activeKeys, disabled: combination.disabled, enablePressStyles };
}
