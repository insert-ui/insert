import { Checkbox } from "@insert-ui/react";

export default function UncontrolledCheckbox() {
  return (
    <Checkbox defaultChecked id="uncontrolled" name="uncontrolled" value="uncontrolled">
      I am an uncontrolled checkbox
    </Checkbox>
  );
}
