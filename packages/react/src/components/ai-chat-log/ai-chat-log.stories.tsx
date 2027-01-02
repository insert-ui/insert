import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageActionCard,
  AIChatMessageActionGroup,
  AIChatMessageAuthor,
  AIChatMessageBody,
  AIChatMessageLoading,
  AIChatMessageSource,
  AIChatMessageSourceLink,
  AIChatEvent,
  AIChatLogger,
  Button,
  useAIChatLogger,
} from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "AI Chat Log" });

function Conversation({ large = false }) {
  const [helpful, setHelpful] = useState(false);

  return (
    <AIChatLog aria-label="SMS support" size={large ? "fullScreen" : "default"}>
      <AIChatEvent withSeparator>Today</AIChatEvent>
      <AIChatMessage variant="user">
        <AIChatMessageAuthor avatarName="Gibby Radki">You</AIChatMessageAuthor>
        <AIChatMessageBody timestamp="12:01">Why did message delivery fail?</AIChatMessageBody>
      </AIChatMessage>
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody timestamp="12:02">
          The phone may be off.<AIChatMessageSource>1</AIChatMessageSource>
          <AIChatMessageSourceLink
            i18nExternalLinkLabel="External link"
            i18nSourceLabel="Read more"
            number="1"
            url="https://www.twilio.com/docs/api/errors/30003"
          >
            Error 30003
          </AIChatMessageSourceLink>
        </AIChatMessageBody>
        <AIChatMessageActionGroup>
          <AIChatMessageActionCard aria-label="Rate this answer">
            <Button
              aria-pressed={helpful}
              onPress={() => setHelpful(!helpful)}
              size="reset"
              variant="reset"
            >
              Helpful
            </Button>
          </AIChatMessageActionCard>
        </AIChatMessageActionGroup>
      </AIChatMessage>
      <AIChatEvent>Alex joined</AIChatEvent>
      <AIChatMessage variant="agent">
        <AIChatMessageAuthor avatarIcon={IconUser}>Alex</AIChatMessageAuthor>
        <AIChatMessageBody>I can check your delivery logs.</AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}

export const Compact = meta.story({ render: () => <Conversation /> });

export const FullScreen = meta.story({ render: () => <Conversation large /> });

function Pending() {
  const [stopped, setStopped] = useState(false);

  return (
    <AIChatLog aria-label="Asistencia">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Asistente</AIChatMessageAuthor>
        <AIChatMessageBody>
          {stopped ? (
            "Generación detenida"
          ) : (
            <AIChatMessageLoading
              i18nAIScreenReaderText="respuesta de IA"
              i18nStopGeneratingLabel="Detener"
              onStopLoading={() => setStopped(true)}
            />
          )}
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}

export const Stop = meta.story({ render: () => <Pending /> });

export const Loading = meta.story({
  render: () => (
    <AIChatLog aria-label="Support">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          <AIChatMessageLoading />
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  ),
});

function History() {
  const { aiChats, clear, push } = useAIChatLogger();

  return (
    <>
      <Button
        onPress={() =>
          push({
            content: (
              <AIChatMessage variant="bot">
                <AIChatMessageAuthor>Assistant</AIChatMessageAuthor>
                <AIChatMessageBody animated>
                  Check your <strong>delivery logs</strong>.
                </AIChatMessageBody>
              </AIChatMessage>
            ),
            variant: "bot",
          })
        }
        variant="primary"
      >
        Add answer
      </Button>
      <Button onPress={clear} variant="secondary">
        Clear
      </Button>
      <AIChatLogger aiChats={aiChats} aria-label="Answers" />
    </>
  );
}

export const Animated = meta.story({ render: () => <History /> });
