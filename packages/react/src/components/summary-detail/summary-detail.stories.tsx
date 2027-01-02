import {
  Anchor,
  Box,
  Button,
  Card,
  Heading,
  SummaryDetail,
  SummaryDetailContent,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  Text,
} from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Summary Detail" });

function CallDetails() {
  return (
    <SummaryDetailContent>
      <Text as="strong">Agent: </Text>John Doe
      <Text as="span" color="colorTextWeaker" marginX="space40">
        |
      </Text>
      <Text as="strong">Duration: </Text>3m 14s
    </SummaryDetailContent>
  );
}

function CallTitle({ transcript = false }: { transcript?: boolean }) {
  return (
    <SummaryDetailHeadingContent>
      <Heading as="h2" marginBottom="space0" variant="heading50">
        Inbound call
      </Heading>
      <Text as="p" fontSize="fontSize20" fontWeight="fontWeightLight">
        Jan 11, 2023
        {transcript && (
          <Anchor href="#transcript" marginLeft="space30">
            View transcript
          </Anchor>
        )}
      </Text>
    </SummaryDetailHeadingContent>
  );
}

export const Default = meta.story({
  render: () => (
    <>
      <SummaryDetail>
        <SummaryDetailHeading>
          <SummaryDetailToggleButton aria-label="Inbound call details" />
          <CallTitle transcript />
        </SummaryDetailHeading>
        <CallDetails />
      </SummaryDetail>
      <details>
        <summary>Call transcript</summary>
        <Text as="p" id="transcript">
          John Doe: How can I help you?
        </Text>
      </details>
    </>
  ),
});

export const OpenByDefault = meta.story({
  render: () => (
    <SummaryDetail defaultExpanded>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton />
        <CallTitle />
      </SummaryDetailHeading>
      <CallDetails />
    </SummaryDetail>
  ),
});

export const InContainer = meta.story({
  render: () => (
    <Box width="size20">
      <Card>
        <SummaryDetail defaultExpanded>
          <SummaryDetailHeading>
            <SummaryDetailToggleButton />
            <CallTitle />
          </SummaryDetailHeading>
          <SummaryDetailContent>
            <Text as="p">
              <strong>Agent: </strong>John Doe
            </Text>
            <Text as="p">
              <strong>Duration: </strong>3m 14s
            </Text>
          </SummaryDetailContent>
        </SummaryDetail>
      </Card>
    </Box>
  ),
});

export const AlternateComposition = meta.story({
  render: () => (
    <Box width="size30">
      <SummaryDetail defaultExpanded>
        <CallDetails />
        <SummaryDetailHeading>
          <CallTitle />
          <SummaryDetailToggleButton />
        </SummaryDetailHeading>
      </SummaryDetail>
    </Box>
  ),
});

function Delayed() {
  const [expanded, setExpanded] = useState(false);
  const [waiting, setWaiting] = useState(false);

  function requestChange(next: boolean) {
    setWaiting(true);
    setTimeout(() => {
      setExpanded(next);
      setWaiting(false);
    }, 500);
  }

  const label = expanded ? "Hide with delay" : "Show with delay";

  return (
    <SummaryDetail isExpanded={expanded} onExpandedChange={requestChange}>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton isPending={waiting} />
        <SummaryDetailHeadingContent aria-live="polite">
          {waiting ? "Please wait..." : label}
        </SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <CallDetails />
    </SummaryDetail>
  );
}

export const DelayedResponse = meta.story({ render: () => <Delayed /> });

export const Disabled = meta.story({
  render: () => (
    <SummaryDetail defaultExpanded>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton isDisabled />
        <CallTitle />
      </SummaryDetailHeading>
      <CallDetails />
    </SummaryDetail>
  ),
});

function Controlled() {
  const [expanded, setExpanded] = useState(false);

  return (
    <SummaryDetail isExpanded={expanded} onExpandedChange={setExpanded}>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton aria-label="Call notes" />
        <SummaryDetailHeadingContent>Call notes</SummaryDetailHeadingContent>
        <Button onPress={() => setExpanded(true)} size="small">
          Read
        </Button>
      </SummaryDetailHeading>
      <SummaryDetailContent transition="opacity 100ms ease">
        Call back on Friday.{" "}
        <Button onPress={() => setExpanded(false)} size="small">
          Close
        </Button>
      </SummaryDetailContent>
    </SummaryDetail>
  );
}

export const Animated = meta.story({ render: () => <Controlled /> });

function Customized({ custom = false }: { custom?: boolean }) {
  return (
    <SummaryDetail
      backgroundColor="colorBackgroundPrimaryWeaker"
      borderRadius="borderRadius30"
      boxShadow="shadowElevation10"
      defaultExpanded
      element={custom ? "CALL" : undefined}
      padding="space60"
    >
      <SummaryDetailHeading element={custom ? "CALL_HEADING" : undefined} fontSize="fontSize60">
        <SummaryDetailToggleButton
          element={custom ? "CALL_TOGGLE_BUTTON" : undefined}
          fontSize="fontSize60"
        />
        <SummaryDetailHeadingContent
          element={custom ? "CALL_HEADING_CONTENT" : undefined}
          fontSize="fontSize60"
        >
          Inbound call
        </SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent element={custom ? "CALL_CONTENT" : undefined} fontSize="fontSize60">
        Agent: John Doe
      </SummaryDetailContent>
    </SummaryDetail>
  );
}

export const DefaultElementNames = meta.story({ render: () => <Customized /> });

export const CustomElementNames = meta.story({ render: () => <Customized custom /> });
