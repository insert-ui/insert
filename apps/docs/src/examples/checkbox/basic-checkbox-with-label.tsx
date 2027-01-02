import { Checkbox } from "@insert-ui/react";
import { useState } from "react";

export default function BasicCheckboxWithLabel() {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox
      checked={checked}
      id="certificate"
      name="certificate"
      onChange={(event) => setChecked(event.currentTarget.checked)}
      value="certificate"
    >
      Enable SSL certificate validation
    </Checkbox>
  );
}
