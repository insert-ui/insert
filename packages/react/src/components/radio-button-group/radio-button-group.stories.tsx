import { Anchor, Box, RadioButton, RadioButtonGroup } from "@insert-ui/react";
import { useState } from "react";
import DisabledExample from "../../../../../apps/docs/src/examples/radio-button-group/disabled.tsx";
import ErrorExample from "../../../../../apps/docs/src/examples/radio-button-group/error.tsx";
import TextExample from "../../../../../apps/docs/src/examples/radio-button-group/text.tsx";
import Product from "../../../../../apps/docs/src/examples/radio-button-group/text-and-icon.tsx";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Radio Button Group" });

export const Attached = meta.story({ render: () => <TextExample /> });

export const TextAndIcon = meta.story({ render: () => <Product /> });

export const Error = meta.story({ render: () => <ErrorExample /> });

export const DisabledOption = meta.story({ render: () => <DisabledExample /> });

export const Required = meta.story({
  render: () => (
    <RadioButtonGroup
      i18nRequiredLabel="Obligatorio"
      lang="es"
      legend="Elige un día"
      name="dia"
      required
    >
      <RadioButton value="mon">Lunes</RadioButton>
      <RadioButton value="tue">Martes</RadioButton>
    </RadioButtonGroup>
  ),
});

export const Many = meta.story({
  render: () => (
    <Box overflowX="auto" padding="space30">
      <RadioButtonGroup attached legend="Choose a letter" name="alphabet">
        {[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((letter) => (
          <RadioButton key={letter} value={letter}>
            {letter}
          </RadioButton>
        ))}
      </RadioButtonGroup>
    </Box>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <Box display="grid" gap="space60">
      {["work", "home"].map((name) => (
        <RadioButtonGroup
          attached
          disabled
          errorText={name === "work" ? "Phone service is unavailable." : undefined}
          key={name}
          legend={name === "work" ? "Work contact" : "Home contact"}
          name={name}
        >
          <RadioButton defaultChecked value="phone">
            Phone
          </RadioButton>
          <RadioButton value="text">Text</RadioButton>
          <RadioButton value="email">Email</RadioButton>
        </RadioButtonGroup>
      ))}
    </Box>
  ),
});

export const Controlled = meta.story({
  render: function Contact() {
    const [value, setValue] = useState("text");

    return (
      <RadioButtonGroup
        helpText="We cannot send texts to a landline."
        legend={
          <>
            Choose a <Anchor href="/contact">contact method</Anchor>
          </>
        }
        name="contact"
        onChange={setValue}
        value={value}
      >
        <RadioButton value="phone">Phone</RadioButton>
        <RadioButton hasError value="text">
          Text
        </RadioButton>
        <RadioButton value="email">Email</RadioButton>
      </RadioButtonGroup>
    );
  },
});

export const Customized = meta.story({
  render: function Format() {
    const [value, setValue] = useState("bar");

    return (
      <RadioButtonGroup
        backgroundColor="colorBackground"
        element="CHART"
        legend="Chart type"
        name="chart"
        padding="space40"
      >
        {["Bar", "Line", "Pie"].map((chart) => (
          <RadioButton
            borderRadius="borderRadiusPill"
            checked={value === chart.toLowerCase()}
            element="CHART_OPTION"
            key={chart}
            onChange={(event) => setValue(event.currentTarget.value)}
            paddingX="space60"
            value={chart.toLowerCase()}
          >
            {chart}
          </RadioButton>
        ))}
      </RadioButtonGroup>
    );
  },
});
