import { Form, FormControl, Label, Slider } from "@insert-ui/react";
import { useId, useState } from "react";

const percent = new Intl.NumberFormat("en-US", { style: "percent" });

export default function ChooseARange() {
  const id = useId();
  const [opacity, setOpacity] = useState(0.5);
  const [backups, setBackups] = useState(1);

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Opacity</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          maxValue={1}
          numberFormatter={percent}
          onChange={setOpacity}
          step={0.01}
          value={opacity}
        />
      </FormControl>
      <FormControl>
        <Label htmlFor={id + "-backups"}>Number of backups</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id + "-backups"}
          maxValue={3}
          onChange={setBackups}
          value={backups}
        />
      </FormControl>
    </Form>
  );
}
