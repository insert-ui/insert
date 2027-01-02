import { Checkbox, CheckboxGroup } from "@insert-ui/react";
import { useState } from "react";

export default function UncheckedCheckedAndIndeterminate() {
  const [carrier, setCarrier] = useState(true);
  const [caller, setCaller] = useState(false);

  return (
    <CheckboxGroup isSelectAll legend="Include in results" name="results">
      <Checkbox
        checked={carrier && caller}
        indeterminate={carrier !== caller}
        name=""
        onChange={(event) => {
          setCarrier(event.currentTarget.checked);
          setCaller(event.currentTarget.checked);
        }}
      >
        Select all
      </Checkbox>
      <Checkbox
        checked={carrier}
        onChange={(event) => setCarrier(event.currentTarget.checked)}
        value="identity"
      >
        Identity carrier
      </Checkbox>
      <Checkbox
        checked={caller}
        onChange={(event) => setCaller(event.currentTarget.checked)}
        value="caller_name"
      >
        Caller name
      </Checkbox>
    </CheckboxGroup>
  );
}
