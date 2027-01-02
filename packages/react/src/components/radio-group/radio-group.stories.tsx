import { Radio, RadioGroup } from "@insert-ui/react";
import VerticallyStackedRadioGroupExample from "../../../../../apps/docs/src/examples/radio-group/vertically-stacked-radio-group.tsx";
import PreSelectedValueExample from "../../../../../apps/docs/src/examples/radio-group/pre-selected-value.tsx";
import HorizontalAlignmentExample from "../../../../../apps/docs/src/examples/radio-group/horizontal-alignment.tsx";
import WithHelpTextExample from "../../../../../apps/docs/src/examples/radio-group/with-help-text.tsx";
import WithSuffixExample from "../../../../../apps/docs/src/examples/radio-group/with-suffix.tsx";
import RequiredUsageExample from "../../../../../apps/docs/src/examples/radio-group/required-usage.tsx";
import GroupErrorExample from "../../../../../apps/docs/src/examples/radio-group/group-error.tsx";
import DisabledGroupExample from "../../../../../apps/docs/src/examples/radio-group/disabled-group.tsx";
import InternationalizationExample from "../../../../../apps/docs/src/examples/radio-group/internationalization.tsx";
import UncontrolledExample from "../../../../../apps/docs/src/examples/radio-group/uncontrolled.tsx";
import ControlledExample from "../../../../../apps/docs/src/examples/radio-group/controlled.tsx";
import DisabledExample from "../../../../../apps/docs/src/examples/radio-group/disabled.tsx";
import CheckedAndDisabledExample from "../../../../../apps/docs/src/examples/radio-group/checked-and-disabled.tsx";
import IndividualErrorExample from "../../../../../apps/docs/src/examples/radio-group/individual-error.tsx";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Radio Group" });

export const VerticallyStackedRadioGroup = meta.story({
  render: () => <VerticallyStackedRadioGroupExample />,
});

export const PreSelectedValue = meta.story({ render: () => <PreSelectedValueExample /> });

export const HorizontalAlignment = meta.story({ render: () => <HorizontalAlignmentExample /> });

export const WithHelpText = meta.story({ render: () => <WithHelpTextExample /> });

export const WithSuffix = meta.story({ render: () => <WithSuffixExample /> });

export const RequiredUsage = meta.story({ render: () => <RequiredUsageExample /> });

export const GroupError = meta.story({ render: () => <GroupErrorExample /> });

export const DisabledGroup = meta.story({ render: () => <DisabledGroupExample /> });

export const Internationalization = meta.story({ render: () => <InternationalizationExample /> });

export const Uncontrolled = meta.story({ render: () => <UncontrolledExample /> });

export const Controlled = meta.story({ render: () => <ControlledExample /> });

export const Disabled = meta.story({ render: () => <DisabledExample /> });

export const CheckedAndDisabled = meta.story({ render: () => <CheckedAndDisabledExample /> });

export const IndividualError = meta.story({ render: () => <IndividualErrorExample /> });

export const OptionHelp = meta.story({
  render: () => (
    <RadioGroup legend="Address implementation" name="implementation">
      <Radio helpText="Supports inbound and outbound SMS and attachments." value="conversations">
        Conversations
      </Radio>
      <Radio helpText="Supports inbound SMS." value="legacy">
        Legacy
      </Radio>
    </RadioGroup>
  ),
});
