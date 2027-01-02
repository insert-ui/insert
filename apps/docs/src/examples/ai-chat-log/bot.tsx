import { AIChatLog, AIChatMessage, AIChatMessageAuthor, AIChatMessageBody } from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="Bot">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          Here is what I found, error code 30003 means: The destination phone is unavailable or
          turned off, or it may be a landline or phone that doesn’t support SMS.
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
