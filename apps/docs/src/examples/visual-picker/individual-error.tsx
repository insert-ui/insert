import { useId, useState } from "react";
import { VisualPickerRadioGroup, VisualPickerRadio, Box, Text } from "@insert-ui/react";

const plans = [
  { description: "Most basic option", name: "Basic", price: 30 },
  { description: "Best for businesses", name: "Business", price: 150 },
  { description: "For large businesses. Your account does not qualify.", name: "Pro", price: 300 },
];

export default function IndividualErrorExample() {
  const [plan, setPlan] = useState("Basic");

  return (
    <VisualPickerRadioGroup
      helpText="The new plan will take effect at the start of the upcoming cycle."
      legend="Select a plan"
      name={useId()}
      onChange={setPlan}
      orientation="horizontal"
      value={plan}
    >
      {plans.map(({ description, name, price }) => (
        <VisualPickerRadio
          hasError={name === "Pro"}
          key={name}
          labelText={name + " plan, " + price + " US dollars per user per month"}
          value={name}
        >
          <Box display="flex" flexDirection="column" gap="space30">
            <Text fontSize="fontSize60" fontWeight="fontWeightSemibold">
              {name} plan
            </Text>
            <Text color="colorTextWeak">{description}</Text>
            <Box paddingBlock="space50" textAlign="center">
              <Text as="div" fontSize="fontSize60" fontWeight="fontWeightSemibold">
                ${price}
              </Text>
              <Text color="colorTextWeak">USD/user/month</Text>
            </Box>
          </Box>
        </VisualPickerRadio>
      ))}
    </VisualPickerRadioGroup>
  );
}
