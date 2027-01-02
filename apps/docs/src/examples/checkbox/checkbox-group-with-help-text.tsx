import { Checkbox, CheckboxGroup, Anchor, Text } from "@insert-ui/react";

export default function CheckboxGroupWithHelpText() {
  return (
    <CheckboxGroup
      helpText="Select at least one ad partner to create a campaign."
      legend="Which ad partners do you want to use?"
      name="ad_partners"
    >
      <Checkbox
        helpText={
          <Text as="span" color="colorTextWeak">
            Questions?{" "}
            <Anchor href="https://www.facebook.com/business/ads">Learn about advertising</Anchor>.
          </Text>
        }
        value="facebook"
      >
        Facebook
      </Checkbox>
      <Checkbox
        helpText={
          <Text as="span" color="colorTextWeak">
            Questions?{" "}
            <Anchor href="https://www.facebook.com/business/ads">Learn about advertising</Anchor>.
          </Text>
        }
        value="instagram"
      >
        Instagram
      </Checkbox>
    </CheckboxGroup>
  );
}
