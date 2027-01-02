import {
  VisualPickerCheckbox,
  VisualPickerCheckboxGroup,
  VisualPickerRadioGroup,
  VisualPickerRadio,
} from "./index.ts";

// @ts-expect-error Required groups need a translated marker.
<VisualPickerCheckboxGroup legend="Jours" name="days" required>
  Jours
</VisualPickerCheckboxGroup>;

// @ts-expect-error Required groups need a translated marker.
<VisualPickerRadioGroup legend="Plan" name="plan" onChange={String} required value="">
  Plan
</VisualPickerRadioGroup>;

// @ts-expect-error Each radio needs an accessible name.
<VisualPickerRadio value="pro">Pro</VisualPickerRadio>;

// @ts-expect-error Each checkbox needs an accessible name.
<VisualPickerCheckbox checked onChange={String}>
  SMS
</VisualPickerCheckbox>;

// @ts-expect-error The app controls the selection.
<VisualPickerCheckbox defaultChecked labelText="SMS" onChange={String}>
  SMS
</VisualPickerCheckbox>;
