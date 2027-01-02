"use client";

import { type ReactElement, useCallback, useId, useRef, useState } from "react";
import type { MessageVariants } from "./message-variant-context.ts";

export type Chat = { content: ReactElement; id: string; variant?: MessageVariants };

export type PartialIDChat = Omit<Chat, "id"> & { id?: string };

export type UseChatLogger = (...initialChats: Array<PartialIDChat>) => {
  chats: Array<Chat>;
  clear: () => void;
  pop: (id?: string) => void;
  push: (chat: PartialIDChat) => void;
};

export const useChatLogger: UseChatLogger = (...initialChats) => {
  const prefix = useId();

  const [chats, setChats] = useState<Array<Chat>>(() =>
    initialChats.map((chat, index) => ({ ...chat, id: chat.id ?? `uid${prefix}-${index}` })),
  );

  const next = useRef(chats.length);

  const push = useCallback(
    (chat: PartialIDChat) => {
      const id = chat.id ?? `uid${prefix}-${next.current++}`;
      setChats((current) => [...current, { ...chat, id }]);
    },
    [prefix],
  );

  const pop = useCallback(
    (id?: string) =>
      setChats((current) =>
        id === undefined ? current.slice(0, -1) : current.filter((chat) => chat.id !== id),
      ),
    [],
  );

  const clear = useCallback(() => setChats([]), []);

  return { chats, clear, pop, push };
};
