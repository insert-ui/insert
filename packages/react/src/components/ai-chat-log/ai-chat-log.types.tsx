import {
  AIChatMessageActionCard,
  AIChatMessageBody,
  AIChatMessageLoading,
  AIChatMessageSourceLink,
} from "./index.ts";

function stop() {
  return;
}

// @ts-expect-error The button needs visible text.
<AIChatMessageLoading i18nAIScreenReaderText="réponse" onStopLoading={stop} />;

// @ts-expect-error The button needs context for screen readers.
<AIChatMessageLoading i18nStopGeneratingLabel="Arrêter" onStopLoading={stop} />;

// @ts-expect-error The link needs visible text.
<AIChatMessageSourceLink i18nExternalLinkLabel="Externe" number="1" url="/">
  Article
</AIChatMessageSourceLink>;

// @ts-expect-error The external link icon needs a translation.
<AIChatMessageSourceLink i18nSourceLabel="Lire" number="1" url="/">
  Article
</AIChatMessageSourceLink>;

// @ts-expect-error A card needs a group name.
<AIChatMessageActionCard />;

// @ts-expect-error The parent message assigns the body ID.
<AIChatMessageBody id="duplicate" />;
