import {
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxHelpText,
  BaseRadioCheckboxLabelText,
} from "./index.ts";

// @ts-expect-error The app supplies the optional marker in the reader's language.
<BaseRadioCheckboxLabel htmlFor="sms" optional>
  SMS
</BaseRadioCheckboxLabel>;

// @ts-expect-error The visible name comes from the caller.
<BaseRadioCheckboxLabelText />;

// @ts-expect-error The description needs the ID that the field references.
<BaseRadioCheckboxHelpText>One message per day.</BaseRadioCheckboxHelpText>;
