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

  function subscribe(notify: () => void, combinations: useKeyCombinationsProps["combinations"]) {
    function down(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      const code = event.code || key;

      if (event.repeat) {
        return;
      }

      // macOS can omit letter keyups while Command stays down.
      if (activeKeys.includes("meta") && !modifiers.has(key)) {
        for (const [heldCode, name] of keysByCode) {
          if (!modifiers.has(name)) {
            keysByCode.delete(heldCode);
          }
        }

        activeKeys = activeKeys.filter((name) => modifiers.has(name));
      }

      if (keysByCode.has(code)) {
        return;
      }

      keysByCode.set(code, key);

      if (activeKeys.includes(key)) {
        return;
      }

      activeKeys = [...activeKeys, key];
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
      if (event.key === "Meta") {
        clear();
      } else if (keysByCode.delete(event.code || event.key.toLowerCase())) {
        activeKeys = [...new Set(keysByCode.values())];
        notify();
      }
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
