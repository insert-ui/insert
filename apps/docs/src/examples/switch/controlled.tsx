import { Switch } from "@insert-ui/react";
import { useState } from "react";

export default function Controlled() {
  const [on, setOn] = useState(false);

  return (
    <Switch checked={on} onChange={() => setOn(!on)}>
      Notifications
    </Switch>
  );
}
