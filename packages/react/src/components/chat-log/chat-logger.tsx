"use client";

import { type JSX, useCallback, useState } from "react";
import { Box } from "../box/index.ts";
import { ChatLog, type ChatLogProps } from "./chat-log.tsx";
import type { Chat } from "./use-chat-logger.ts";

export type ChatLoggerProps = ChatLogProps & { chats: Array<Chat>; children?: never };

type EntryData = Pick<Chat, "id" | "content"> & { variant?: string };

function Entry({
  chat,
  exiting,
  onExit,
}: {
  chat: EntryData;
  exiting: boolean;
  onExit: (id: string) => void;
}): JSX.Element {
  const { id, variant } = chat;

  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (exiting) {
          onExit(id);
        }

        return;
      }

      const start = getComputedStyle(node).direction === "rtl" ? 100 : -100;
      const offset = variant === "inbound" ? start : variant === "outbound" ? -start : 0;

      const animation = node.animate(
        [
          { opacity: 0, transform: `translateX(${offset}px)` },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { direction: exiting ? "reverse" : "normal", duration: 240, easing: "ease-out" },
      );

      if (exiting) {
        animation.onfinish = () => onExit(id);
      }

      return () => animation.cancel();
    },
    [exiting, id, onExit, variant],
  );

  return (
    <Box inert={exiting} ref={ref} role="presentation">
      {chat.content}
    </Box>
  );
}

export function ChatLogger({ chats, ...props }: ChatLoggerProps): JSX.Element {
  return (
    <ChatLog overflowX="clip" {...props}>
      <ChatEntries chats={chats} />
    </ChatLog>
  );
}

export function ChatEntries({ chats }: { chats: Array<EntryData> }): JSX.Element {
  const [previous, setPrevious] = useState(chats);
  const [entries, setEntries] = useState(chats);
  const active = new Set(chats.map((chat) => chat.id));

  if (previous !== chats) {
    const next = [...chats];
    entries.forEach((chat, index) => {
      if (!active.has(chat.id)) {
        next.splice(index, 0, chat);
      }
    });
    setPrevious(chats);
    setEntries(next);
  }

  const remove = useCallback(
    (id: string) => setEntries((current) => current.filter((chat) => chat.id !== id)),
    [],
  );

  return (
    <>
      {entries.map((chat) => (
        <Entry chat={chat} exiting={!active.has(chat.id)} key={chat.id} onExit={remove} />
      ))}
    </>
  );
}
