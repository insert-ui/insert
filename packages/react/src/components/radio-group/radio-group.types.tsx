import { Radio, RadioGroup } from "./index.ts";

declare const required: boolean;

// @ts-expect-error The required marker needs a translation.
<RadioGroup legend="Mode" name="mode" required>
  Options
</RadioGroup>;

// @ts-expect-error A dynamic requirement also needs a translation.
<RadioGroup legend="Mode" name="mode" required={required}>
  Options
</RadioGroup>;

// @ts-expect-error Supply a visible question.
<RadioGroup name="mode">Options</RadioGroup>;

// @ts-expect-error Supply the option name.
<Radio value="sms" />;

// @ts-expect-error A radio cannot be both controlled and uncontrolled.
<Radio checked defaultChecked>
  SMS
</Radio>;
