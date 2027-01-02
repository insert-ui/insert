import { Checkbox } from "@insert-ui/react";
import { useState } from "react";

export default function AboutCheckboxes() {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox
      checked={checked}
      id="blm"
      name="blm"
      onChange={(event) => setChecked(event.currentTarget.checked)}
      value="blm"
    >
      Enable SSL certificate validation
    </Checkbox>
  );
}
