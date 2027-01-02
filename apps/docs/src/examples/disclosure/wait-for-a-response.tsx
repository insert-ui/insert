import { Disclosure, DisclosurePanel, DisclosureHeading } from "@insert-ui/react";
import { useState } from "react";

export default function WaitForAResponse() {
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
    <Disclosure isExpanded={expanded} onExpandedChange={requestChange} variant="contained">
      <DisclosureHeading as="h2" isPending={waiting} variant="heading20">
        {waiting ? "Please wait..." : label}
      </DisclosureHeading>
      <DisclosurePanel>Disclosure content</DisclosurePanel>
    </Disclosure>
  );
}
