import { Checkbox, CheckboxGroup, CheckboxDisclaimer } from "./index.ts";

// @ts-expect-error A required option needs a translated marker.
<Checkbox required>Confirmer</Checkbox>;

// @ts-expect-error A required group needs a translated marker.
<CheckboxGroup legend="Jours" name="days" required>
  <Checkbox>Lundi</Checkbox>
</CheckboxGroup>;

// @ts-expect-error A required disclaimer needs a translated marker.
<CheckboxDisclaimer required>Accepter</CheckboxDisclaimer>;

// @ts-expect-error The browser and the application cannot both own selection.
<Checkbox checked defaultChecked>
  SMS
</Checkbox>;

// @ts-expect-error Each option needs a label.
<Checkbox />;
