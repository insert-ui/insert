import { useState } from "react";
import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  AIChatMessageLoading,
} from "@insert-ui/react";

export default function Example() {
  const [stopped, setStopped] = useState(false);

  return (
    <AIChatLog aria-label="Stop generation">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          {stopped ? (
            "Generation stopped."
          ) : (
            <AIChatMessageLoading
              i18nAIScreenReaderText="AI response"
              i18nStopGeneratingLabel="Stop generating"
              onStopLoading={() => setStopped(true)}
            />
          )}
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
