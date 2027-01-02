import { Radio } from "@insert-ui/react";

export default function IndividualError() {
  return (
    <Radio defaultChecked hasError name="criteria" value="criteria">
      Contacts no longer meet entry criteria
    </Radio>
  );
}
