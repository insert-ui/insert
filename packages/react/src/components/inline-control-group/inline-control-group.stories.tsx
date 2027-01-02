import TranslatedRequirementExample from "../../../../../apps/docs/src/examples/inline-control-group/translated-requirement.tsx";
import VerticalExample from "../../../../../apps/docs/src/examples/inline-control-group/vertical.tsx";
import VerticalRequiredExample from "../../../../../apps/docs/src/examples/inline-control-group/vertical-required.tsx";
import VerticalHelpTextExample from "../../../../../apps/docs/src/examples/inline-control-group/vertical-help-text.tsx";
import VerticalErrorTextExample from "../../../../../apps/docs/src/examples/inline-control-group/vertical-error-text.tsx";
import VerticalAllOptionsExample from "../../../../../apps/docs/src/examples/inline-control-group/vertical-all-options.tsx";
import HorizontalExample from "../../../../../apps/docs/src/examples/inline-control-group/horizontal.tsx";
import HorizontalRequiredExample from "../../../../../apps/docs/src/examples/inline-control-group/horizontal-required.tsx";
import HorizontalHelpTextExample from "../../../../../apps/docs/src/examples/inline-control-group/horizontal-help-text.tsx";
import HorizontalErrorTextExample from "../../../../../apps/docs/src/examples/inline-control-group/horizontal-error-text.tsx";
import HorizontalAllOptionsExample from "../../../../../apps/docs/src/examples/inline-control-group/horizontal-all-options.tsx";
import ControlSpacingExample from "../../../../../apps/docs/src/examples/inline-control-group/control-spacing.tsx";
import CustomizedExample from "../../../../../apps/docs/src/examples/inline-control-group/customized.tsx";
import DisabledExample from "../../../../../apps/docs/src/examples/inline-control-group/disabled.tsx";
import PickerLayoutExample from "../../../../../apps/docs/src/examples/inline-control-group/picker-layout.tsx";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Inline Control Group" });

export const TranslatedRequirement = meta.story({ render: () => <TranslatedRequirementExample /> });

export const Vertical = meta.story({ render: () => <VerticalExample /> });

export const VerticalRequired = meta.story({ render: () => <VerticalRequiredExample /> });

export const VerticalHelpText = meta.story({ render: () => <VerticalHelpTextExample /> });

export const VerticalErrorText = meta.story({ render: () => <VerticalErrorTextExample /> });

export const VerticalAllOptions = meta.story({ render: () => <VerticalAllOptionsExample /> });

export const Horizontal = meta.story({ render: () => <HorizontalExample /> });

export const HorizontalRequired = meta.story({ render: () => <HorizontalRequiredExample /> });

export const HorizontalHelpText = meta.story({ render: () => <HorizontalHelpTextExample /> });

export const HorizontalErrorText = meta.story({ render: () => <HorizontalErrorTextExample /> });

export const HorizontalAllOptions = meta.story({ render: () => <HorizontalAllOptionsExample /> });

export const ControlSpacing = meta.story({ render: () => <ControlSpacingExample /> });

export const Customized = meta.story({ render: () => <CustomizedExample /> });

export const Disabled = meta.story({ render: () => <DisabledExample /> });

export const PickerLayout = meta.story({ render: () => <PickerLayoutExample /> });
