import { Switch } from "@insert-ui/react";
import { useRef } from "react";

export default function Uncontrolled() {
  const switchRef = useRef<HTMLInputElement>(null);

  return (
    <Switch name="settings" ref={switchRef} value="notifications">
      Notifications
    </Switch>
  );
}
