import { Switch } from "@insert-ui/react";
import { useState } from "react";

export default function On() {
  const [checked, setChecked] = useState(true);

  return (
    <Switch checked={checked} onChange={() => setChecked(!checked)}>
      Enable SMS notifications
    </Switch>
  );
}
