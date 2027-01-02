import { Checkbox } from "@insert-ui/react";
import { useState } from "react";

export default function ControlledCheckbox() {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox
      checked={checked}
      id="controlled"
      name="controlled"
      onChange={(event) => setChecked(event.currentTarget.checked)}
      value="controlled"
    >
      I am a controlled checkbox
    </Checkbox>
  );
}
