import BasicCheckboxWithLabelExample from "../../../../../apps/docs/src/examples/checkbox/basic-checkbox-with-label.tsx";
import ControlledCheckboxExample from "../../../../../apps/docs/src/examples/checkbox/controlled-checkbox.tsx";
import UncontrolledCheckboxExample from "../../../../../apps/docs/src/examples/checkbox/uncontrolled-checkbox.tsx";
import CheckboxWithHelpTextExample from "../../../../../apps/docs/src/examples/checkbox/checkbox-with-help-text.tsx";
import RequiredCheckboxExample from "../../../../../apps/docs/src/examples/checkbox/required-checkbox.tsx";
import BasicCheckboxGroupExample from "../../../../../apps/docs/src/examples/checkbox/basic-checkbox-group.tsx";
import CheckboxGroupWithHelpTextExample from "../../../../../apps/docs/src/examples/checkbox/checkbox-group-with-help-text.tsx";
import CheckboxWithSuffixExample from "../../../../../apps/docs/src/examples/checkbox/checkbox-with-suffix.tsx";
import CheckboxDisclaimerExample from "../../../../../apps/docs/src/examples/checkbox/checkbox-disclaimer.tsx";
import InternationalizationExample from "../../../../../apps/docs/src/examples/checkbox/internationalization.tsx";
import UncheckedCheckedAndIndeterminateExample from "../../../../../apps/docs/src/examples/checkbox/unchecked-checked-and-indeterminate.tsx";
import DisabledCheckboxExample from "../../../../../apps/docs/src/examples/checkbox/disabled-checkbox.tsx";
import RequiredCheckboxGroupExample from "../../../../../apps/docs/src/examples/checkbox/required-checkbox-group.tsx";
import DisabledCheckboxGroupExample from "../../../../../apps/docs/src/examples/checkbox/disabled-checkbox-group.tsx";
import CheckboxGroupWithAnInlineErrorExample from "../../../../../apps/docs/src/examples/checkbox/checkbox-group-with-an-inline-error.tsx";
import UsageExample from "../../../../../apps/docs/src/examples/checkbox/usage.tsx";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxDisclaimer,
  Stack,
  HiddenCheckbox,
  CheckboxIcon,
  Box,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Checkbox" });

export const BasicCheckboxWithLabel = meta.story({
  render: () => <BasicCheckboxWithLabelExample />,
});

export const ControlledCheckbox = meta.story({ render: () => <ControlledCheckboxExample /> });

export const UncontrolledCheckbox = meta.story({ render: () => <UncontrolledCheckboxExample /> });

export const CheckboxWithHelpText = meta.story({ render: () => <CheckboxWithHelpTextExample /> });

export const RequiredCheckbox = meta.story({ render: () => <RequiredCheckboxExample /> });

export const BasicCheckboxGroup = meta.story({ render: () => <BasicCheckboxGroupExample /> });

export const CheckboxGroupWithHelpText = meta.story({
  render: () => <CheckboxGroupWithHelpTextExample />,
});

export const CheckboxWithSuffix = meta.story({ render: () => <CheckboxWithSuffixExample /> });

export const Disclaimer = meta.story({ render: () => <CheckboxDisclaimerExample /> });

export const Internationalization = meta.story({ render: () => <InternationalizationExample /> });

export const UncheckedCheckedAndIndeterminate = meta.story({
  render: () => <UncheckedCheckedAndIndeterminateExample />,
});

export const DisabledCheckbox = meta.story({ render: () => <DisabledCheckboxExample /> });

export const RequiredCheckboxGroup = meta.story({ render: () => <RequiredCheckboxGroupExample /> });

export const DisabledCheckboxGroup = meta.story({ render: () => <DisabledCheckboxGroupExample /> });

export const CheckboxGroupWithAnInlineError = meta.story({
  render: () => <CheckboxGroupWithAnInlineErrorExample />,
});

export const Usage = meta.story({ render: () => <UsageExample /> });

export const States = meta.story({
  render: () => (
    <Stack gap="space40" orientation="vertical">
      <Checkbox disabled>Unavailable</Checkbox>
      <Checkbox hasError>Missing permission</Checkbox>
      <Checkbox defaultChecked hasError>
        Invalid permission
      </Checkbox>
      <Checkbox disabled hasError>
        Unavailable permission
      </Checkbox>
      <Checkbox defaultChecked disabled hasError>
        Expired permission
      </Checkbox>
      <CheckboxGroup
        errorText="Choose another route."
        isSelectAll
        legend="Routes"
        name="routes"
        orientation="horizontal"
      >
        <Checkbox indeterminate>Select all</Checkbox>
        <Checkbox defaultChecked value="east">
          East
        </Checkbox>
        <Checkbox disabled value="west">
          West
        </Checkbox>
      </CheckboxGroup>
      <CheckboxGroup disabled isSelectAll legend="Regions" name="regions">
        <Checkbox indeterminate>Select all</Checkbox>
        <Checkbox defaultChecked>North</Checkbox>
        <Checkbox>South</Checkbox>
      </CheckboxGroup>
    </Stack>
  ),
});

export const CustomParts = meta.story({
  render: () => (
    <Stack gap="space40" orientation="vertical">
      <CheckboxGroup
        backgroundColor="colorBackground"
        legend="Contact"
        name="contact"
        padding="space40"
      >
        <Checkbox paddingInline={{ base: "space20", md: "space40" }} value="email">
          Email
        </Checkbox>
      </CheckboxGroup>
      <CheckboxDisclaimer
        errorText="Acceptez les conditions."
        helpText="Lisez les conditions."
        i18nRequiredLabel="(requis)"
        lang="fr"
        padding="space60"
        required
      >
        J’accepte les conditions
      </CheckboxDisclaimer>
      <CheckboxDisclaimer disabled>Archived agreement</CheckboxDisclaimer>
      <Box alignItems="center" as="label" display="flex" gap="space20">
        <HiddenCheckbox defaultChecked disabled />
        <CheckboxIcon checked size="sizeIcon30" /> Confirmed
      </Box>
    </Stack>
  ),
});
