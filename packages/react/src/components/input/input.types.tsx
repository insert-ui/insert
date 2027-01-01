import { Input } from "./index.ts";

declare const disabled: boolean;

declare const step: string;

<Input
  disabled={disabled}
  i18nStepDownLabel="Menos"
  i18nStepUpLabel="Más"
  step={step}
  type="number"
/>;

// @ts-expect-error Both buttons need names even when the value starts at the minimum.
<Input defaultValue="0" min="0" type="number" />;

// @ts-expect-error The decrease button needs a name.
<Input i18nStepUpLabel="Más" type="number" />;

// @ts-expect-error The increase button needs a name.
<Input i18nStepDownLabel="Menos" type="number" />;

// @ts-expect-error The field can become editable.
<Input disabled={disabled} type="number" />;

// @ts-expect-error React's input attributes only accept a boolean hidden state.
<Input hidden="until-found" />;
