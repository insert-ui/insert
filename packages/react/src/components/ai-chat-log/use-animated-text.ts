"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  type ReactNode,
  useRef,
  useCallback,
  useState,
} from "react";

function isText(child: ReactNode): child is string {
  return typeof child === "string";
}

function reveal(nodes: ReactNode, remaining: { count: number }): ReactNode {
  return Children.map(nodes, (child) => {
    if (isText(child)) {
      const characters = Array.from(child);
      const visible = characters.slice(0, Math.max(0, remaining.count));
      remaining.count -= characters.length;

      return visible.join("");
    }

    if (isValidElement<{ children?: ReactNode }>(child) && child.props.children != null) {
      const show = remaining.count > 0;
      const children = reveal(child.props.children, remaining);

      return show ? cloneElement(child, {}, children) : null;
    }

    return remaining.count > 0 ? child : null;
  });
}

export function useAnimatedText(
  children: ReactNode,
  animated: boolean,
  speed: number,
  onStart?: () => void,
  onEnd?: () => void,
) {
  const [count, setCount] = useState(animated ? 0 : null);
  const remaining = { count: count ?? 0 };
  const text = count === null ? children : reveal(children, remaining);
  const busy = remaining.count < 0;

  const began = useRef<number>(null);
  const finished = useRef(false);
  const active = count !== null && Number.isFinite(count);

  const animate = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node || !active || finished.current) {
        return;
      }

      if (!busy || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finished.current = true;
        // Children.map assigns keys. Keep those keys after typing to preserve DOM selections.
        setCount(began.current === null ? null : Infinity);
        onEnd?.();

        return;
      }

      if (began.current === null) {
        began.current = performance.now();
        onStart?.();
      }

      const start = began.current;
      let frame: number;

      function advance(now: number) {
        setCount(Math.max(1, Math.floor((now - start) / speed)));
        frame = requestAnimationFrame(advance);
      }

      frame = requestAnimationFrame(advance);

      return () => cancelAnimationFrame(frame);
    },
    [active, busy, onEnd, onStart, speed],
  );

  return { animate, busy, text };
}
