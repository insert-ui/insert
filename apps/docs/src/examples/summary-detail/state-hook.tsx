import {
  SummaryDetail,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  SummaryDetailContent,
  Text,
  useSummaryDetailState,
} from "@insert-ui/react";
import { useState } from "react";

export default function StateHook() {
  const state = useSummaryDetailState();
  const [waiting, setWaiting] = useState(false);

  function toggle() {
    if (waiting) {
      return;
    }

    setWaiting(true);
    setTimeout(() => {
      state.toggle();
      setWaiting(false);
    }, 500);
  }

  const label = state.visible ? "Hide with delay" : "Show with delay";

  return (
    <SummaryDetail state={{ ...state, toggle }}>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton aria-disabled={waiting} />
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
