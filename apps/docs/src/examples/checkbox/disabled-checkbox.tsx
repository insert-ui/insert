import { Checkbox } from "@insert-ui/react";

export default function DisabledCheckbox() {
  return (
    <Checkbox checked disabled name="hammer" value="hammer">
      Can’t touch this
    </Checkbox>
  );
}
