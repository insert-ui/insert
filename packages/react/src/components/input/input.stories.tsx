import { Box, Input, InputElement, Label, type InputProps } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Input" });

const labels = { i18nStepDownLabel: "Decrease amount", i18nStepUpLabel: "Increase amount" };

function Fields({
  variant = "default",
  ...state
}: Pick<InputProps, "variant" | "disabled" | "readOnly" | "hasError">) {
  const inverse = variant === "inverse";
  const label = { disabled: state.disabled, variant };
  const field = { ...state, variant };

  return (
    <Box
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      display="grid"
      gap="space40"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Box>
        <Label {...label} htmlFor="email" required>
          Email address
        </Label>
        <Input
          {...field}
          aria-describedby={state.hasError ? "help" : undefined}
          autoComplete="email"
          id="email"
          name="email"
          placeholder="example@twilio.com"
          required
          type="email"
        />
        {state.hasError && (
          <Box id="help">
            Enter a valid email address. Use the address you use at work so we can match it to your
            company account and send you a confirmation.
          </Box>
        )}
      </Box>
      <Box>
        <Label {...label} htmlFor="website">
          Website
        </Label>
        <Input {...field} id="website" placeholder="https://twilio.com" type="url" />
      </Box>
      <Box>
        <Label {...label} htmlFor="rate">
          Daily rate in dollars
        </Label>
        <Input {...field} defaultValue="40" id="rate" insertAfter="/day" insertBefore="$" />
      </Box>
      <Box>
        <Label {...label} htmlFor="amount">
          Reload amount
        </Label>
        <Input
          {...field}
          {...labels}
          defaultValue="0"
          id="amount"
          max="50"
          min="-50"
          step={5}
          type="number"
        />
      </Box>
      <Input name="reference" type="hidden" value="123" variant={variant} />
    </Box>
  );
}

export const Default = meta.story({ render: () => <Fields /> });

export const ReadOnly = meta.story({ render: () => <Fields readOnly /> });

export const Disabled = meta.story({ render: () => <Fields disabled /> });

export const Error = meta.story({ render: () => <Fields hasError /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });

export const InverseReadOnly = meta.story({ render: () => <Fields readOnly variant="inverse" /> });

export const InverseDisabled = meta.story({ render: () => <Fields disabled variant="inverse" /> });

export const InverseError = meta.story({ render: () => <Fields hasError variant="inverse" /> });

function Quantity() {
  const [value, setValue] = useState("0");
  const [min, setMin] = useState("-50");
  const [max, setMax] = useState("50");
  const [step, setStep] = useState("5");

  return (
    <Box as="form">
      <Label htmlFor="amount">Reload amount</Label>
      <Input
        {...labels}
        id="amount"
        max={max}
        min={min}
        name="amount"
        onChange={(event) => setValue(event.target.value)}
        step={step}
        type="number"
        value={value}
      />
      <Label htmlFor="min">Minimum</Label>
      <Input id="min" onChange={(event) => setMin(event.target.value)} value={min} />
      <Label htmlFor="max">Maximum</Label>
      <Input id="max" onChange={(event) => setMax(event.target.value)} value={max} />
      <Label htmlFor="step">Step</Label>
      <Input id="step" onChange={(event) => setStep(event.target.value)} value={step} />
    </Box>
  );
}

export const Controlled = meta.story({ render: () => <Quantity /> });

export const Limits = meta.story({
  render: () => (
    <Box lang="es">
      <Label htmlFor="lower">Cantidad mínima</Label>
      <Input
        defaultValue="-50"
        i18nStepDownLabel="decrementar"
        i18nStepUpLabel="incrementar"
        id="lower"
        max="50"
        min="-50"
        type="number"
      />
      <Label htmlFor="upper">Cantidad máxima</Label>
      <Input
        defaultValue="50"
        i18nStepDownLabel="decrementar"
        i18nStepUpLabel="incrementar"
        id="upper"
        max="50"
        min="-50"
        type="number"
      />
    </Box>
  ),
});

export const Types = meta.story({
  render: () => (
    <>
      <Label htmlFor="date">Date</Label>
      <Input id="date" type="date" />
      <Label htmlFor="time">Time</Label>
      <Input id="time" type="time" />
      <Label htmlFor="phone">Phone</Label>
      <Input autoComplete="tel" id="phone" type="tel" />
      <Label htmlFor="password">Password</Label>
      <Input autoComplete="current-password" id="password" type="password" />
      <Label htmlFor="search">Search</Label>
      <Input id="search" type="search" />
    </>
  ),
});

export const Custom = meta.story({
  render: () => (
    <>
      <Label htmlFor="title">Title</Label>
      <Input
        _focus={{ fontWeight: "fontWeightBold" }}
        fontSize={["fontSize30", "fontSize40"]}
        id="title"
      />
      <Label htmlFor="quantity">Quantity</Label>
      <Input {...labels} defaultValue="3" id="quantity" step={3} textAlign="right" type="number" />
      <Label htmlFor="name">Name</Label>
      <InputElement
        borderColor="colorBorder"
        borderStyle="solid"
        borderWidth="borderWidth10"
        id="name"
        padding="space0"
      />
    </>
  ),
});
