import {
  SummaryDetail,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  SummaryDetailContent,
  Text,
} from "@insert-ui/react";
import { useState } from "react";

export default function StateHook() {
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
      <SummaryDetailContent>
        <Text as="strong">Agent: </Text>
        <Text as="span">John Doe</Text>
        <Text as="span" color="colorTextWeaker" marginX="space40">
          |
        </Text>
        <Text as="strong">Duration: </Text>
        <Text as="span">3m 14s</Text>
      </SummaryDetailContent>
    </SummaryDetail>
  );
}
