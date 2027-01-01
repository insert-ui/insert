import {
  Disclosure,
  DisclosureContent,
  DisclosureHeading,
  useDisclosureState,
} from "@insert-ui/react";
import { useState } from "react";

export default function WaitForAResponse() {
  const disclosure = useDisclosureState();
  const [waiting, setWaiting] = useState(false);

  function toggle() {
    setWaiting(true);
    setTimeout(() => {
      disclosure.toggle();
      setWaiting(false);
    }, 500);
  }

  const label = disclosure.visible ? "Hide with delay" : "Show with delay";

  return (
    <Disclosure state={{ ...disclosure, toggle }} variant="contained">
      <DisclosureHeading as="h2" disabled={waiting} focusable variant="heading20">
        {waiting ? "Please wait..." : label}
      </DisclosureHeading>
      <DisclosureContent>Disclosure content</DisclosureContent>
    </Disclosure>
  );
}
