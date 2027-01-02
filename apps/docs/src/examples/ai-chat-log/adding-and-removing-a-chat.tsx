import {
  AIChatLogger,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  AIChatMessageLoading,
  Button,
  Box,
  useAIChatLogger,
} from "@insert-ui/react";
import { useState } from "react";

const greetings = ["Hello", "Hi there", "Greetings", "Good to meet you"];

function greeting(index: number) {
  const variant: "user" | "bot" = index % 2 === 0 ? "user" : "bot";

  return {
    content: (
      <AIChatMessage variant={variant}>
        <AIChatMessageAuthor>{variant === "user" ? "You" : "Good Bot"}</AIChatMessageAuthor>
        <AIChatMessageBody>{greetings[index % greetings.length]}</AIChatMessageBody>
      </AIChatMessage>
    ),
    variant,
  };
}

export default function Example() {
  const { aiChats, clear, pop, push } = useAIChatLogger(greeting(0), greeting(1));
  const [loading, setLoading] = useState(false);

  function add() {
    const next = greeting(aiChats.length);

    if (next.variant === "user") {
      push(next);

      return;
    }

    setLoading(true);
    push({
      content: (
        <AIChatMessage variant="bot">
          <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
          <AIChatMessageBody>
            <AIChatMessageLoading />
          </AIChatMessageBody>
        </AIChatMessage>
      ),
      id: "pending",
      variant: "bot",
    });
    setTimeout(() => {
      pop("pending");
      push(next);
      setLoading(false);
    }, 1000);
  }

  return (
    <>
      <Box display="flex" flexWrap="wrap" gap="space30">
        <Button disabled={loading} onPress={add} variant="primary">
          Push
        </Button>
        <Button disabled={loading || !aiChats.length} onPress={() => pop()} variant="secondary">
          Pop
        </Button>
        <Button disabled={loading || !aiChats.length} onPress={clear} variant="secondary">
          Clear
        </Button>
      </Box>
      <AIChatLogger aiChats={aiChats} aria-label="Greetings" />
    </>
  );
}
