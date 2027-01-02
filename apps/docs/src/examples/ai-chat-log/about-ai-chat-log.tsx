import { AIChatLog, AIChatMessage, AIChatMessageAuthor, AIChatMessageBody } from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="About AI Chat Log">
      <AIChatMessage variant="user">
        <AIChatMessageAuthor>You</AIChatMessageAuthor>
        <AIChatMessageBody>What does the SMS delivery error code 30003 mean?</AIChatMessageBody>
      </AIChatMessage>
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
