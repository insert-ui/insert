import {
  AIChatLogger,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  Button,
  useAIChatLogger,
} from "@insert-ui/react";
import { useRef, useState } from "react";

const answer =
  "Twilio API errors include a numeric code. The code can tell you whether a phone number is invalid, a network request failed or the service could not verify your credentials. Look up the code in the error dictionary to find the cause and the steps to fix it.";

export default function Example() {
  const log = useRef<HTMLDivElement>(null);
  const follow = useRef(true);
  const [busy, setBusy] = useState(false);

  function scroll() {
    const node = log.current;

    if (node && follow.current) {
      node.scrollTop = node.scrollHeight;
    }
  }

  function reply(animated: boolean) {
    return (
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody
          animated={animated}
          onAnimationEnd={() => {
            scroll();
            setBusy(false);
          }}
          onAnimationStart={scroll}
        >
          {answer}
        </AIChatMessageBody>
      </AIChatMessage>
    );
  }

  const { aiChats, push } = useAIChatLogger({ content: reply(false), variant: "bot" });

  return (
    <>
      <AIChatLogger
        aiChats={aiChats}
        aria-label="Error codes"
        maxHeight="size30"
        onScroll={({ currentTarget }) => {
          follow.current =
            currentTarget.scrollHeight - currentTarget.scrollTop - currentTarget.clientHeight < 2;
        }}
        overflowY="auto"
        ref={(node) => {
          log.current = node;

          if (!node) {
            return;
          }

          const observer = new ResizeObserver(scroll);

          if (node.firstElementChild) {
            observer.observe(node.firstElementChild);
          }

          return () => observer.disconnect();
        }}
        tabIndex={0}
      />
      <Button
        disabled={busy}
        onPress={() => {
          setBusy(true);
          push({ content: reply(true), variant: "bot" });
        }}
        variant="primary"
      >
        Add animated bot message
      </Button>
    </>
  );
}
