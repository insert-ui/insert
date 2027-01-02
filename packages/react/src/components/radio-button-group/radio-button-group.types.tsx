import { RadioButton, RadioButtonGroup } from "./index.ts";

// @ts-expect-error The app must translate the required marker.
<RadioButtonGroup legend="Jour" name="day" required>
  Choix
</RadioButtonGroup>;

// @ts-expect-error Choose controlled or uncontrolled selection.
<RadioButton checked defaultChecked>
  Lundi
</RadioButton>;

// @ts-expect-error A radio has no mixed state.
<RadioButton indeterminate>Lundi</RadioButton>;
