import { useState } from "react";
import { VisualPickerCheckboxGroup, VisualPickerCheckbox } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";
import VerticalRadioExample from "../../../../../apps/docs/src/examples/visual-picker/vertical-radio.tsx";
import CheckedExample from "../../../../../apps/docs/src/examples/visual-picker/checked.tsx";
import HorizontalRadioExample from "../../../../../apps/docs/src/examples/visual-picker/horizontal-radio.tsx";
import IndividualErrorExample from "../../../../../apps/docs/src/examples/visual-picker/individual-error.tsx";
import VerticalCheckboxExample from "../../../../../apps/docs/src/examples/visual-picker/vertical-checkbox.tsx";
import DisabledExample from "../../../../../apps/docs/src/examples/visual-picker/disabled.tsx";
import HorizontalCheckboxExample from "../../../../../apps/docs/src/examples/visual-picker/horizontal-checkbox.tsx";
import GroupErrorExample from "../../../../../apps/docs/src/examples/visual-picker/group-error.tsx";
import InternationalizationExample from "../../../../../apps/docs/src/examples/visual-picker/internationalization.tsx";

const meta = preview.meta({ title: "Visual Picker" });

export const VerticalRadio = meta.story({ render: () => <VerticalRadioExample /> });

export const Checked = meta.story({ render: () => <CheckedExample /> });

export const HorizontalRadio = meta.story({ render: () => <HorizontalRadioExample /> });

export const IndividualError = meta.story({ render: () => <IndividualErrorExample /> });

export const VerticalCheckbox = meta.story({ render: () => <VerticalCheckboxExample /> });

export const Disabled = meta.story({ render: () => <DisabledExample /> });

export const HorizontalCheckbox = meta.story({ render: () => <HorizontalCheckboxExample /> });

export const GroupError = meta.story({ render: () => <GroupErrorExample /> });

export const Internationalization = meta.story({ render: () => <InternationalizationExample /> });

function Delivery() {
  const [email, setEmail] = useState(false);

  return (
    <VisualPickerCheckboxGroup legend="Delivery" name="delivery">
      <VisualPickerCheckbox
        checked={email}
        hasError={!email}
        indeterminate={!email}
        labelText="All services"
        onChange={(event) => setEmail(event.currentTarget.checked)}
      >
        All services
      </VisualPickerCheckbox>
      <VisualPickerCheckbox
        checked
        disabled
        labelText="SMS"
        onChange={() => setEmail(false)}
        value="sms"
      >
        SMS
      </VisualPickerCheckbox>
      <VisualPickerCheckbox
        checked={email}
        labelText="Email"
        onChange={(event) => setEmail(event.currentTarget.checked)}
        value="email"
      >
        Email
      </VisualPickerCheckbox>
    </VisualPickerCheckboxGroup>
  );
}

export const MixedAndDisabled = meta.story({ render: () => <Delivery /> });
