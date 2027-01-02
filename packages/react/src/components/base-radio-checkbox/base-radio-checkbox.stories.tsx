import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
  BaseRadioCheckboxHelpText,
  Box,
  Stack,
} from "@insert-ui/react";
import { useState } from "react";
import { Checkbox } from "react-aria-components";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Base Radio Checkbox" });

function NativeStates() {
  const [mixed, setMixed] = useState(true);

  return (
    <Stack gap="space40" orientation="vertical">
      {[
        { label: "Available" },
        { checked: true, label: "Selected" },
        { label: "Some selected", mixed },
        { disabled: true, label: "Unavailable" },
        { checked: true, disabled: true, label: "Previously selected" },
        { invalid: true, label: "Choose a channel" },
        { checked: true, invalid: true, label: "Unsupported channel" },
        { checked: true, disabled: true, invalid: true, label: "Unavailable channel" },
      ].map(({ checked, disabled, invalid, label, mixed }) => {
        const id = label.replaceAll(" ", "-");

        return (
          <Box key={id}>
            <Box
              aria-checked={mixed ? "mixed" : undefined}
              aria-invalid={invalid}
              as="input"
              clipPath="inset(50%)"
              defaultChecked={checked}
              disabled={disabled}
              id={id}
              onChange={() => {
                if (mixed) {
                  setMixed(false);
                }
              }}
              position="absolute"
              ref={(node) => {
                if (node && mixed) {
                  node.indeterminate = true;
                }
              }}
              type="checkbox"
            />
            <BaseRadioCheckboxLabel disabled={disabled} htmlFor={id}>
              <BaseRadioCheckboxControl
                _boxChild={{ visibility: "hidden" }}
                _checkedSiblingAndBoxChild={{ visibility: "visible" }}
                borderRadius="borderRadius20"
                disabled={disabled}
              >
                <span>{mixed ? "−" : "✓"}</span>
              </BaseRadioCheckboxControl>
              <BaseRadioCheckboxLabelText>{label}</BaseRadioCheckboxLabelText>
            </BaseRadioCheckboxLabel>
          </Box>
        );
      })}
    </Stack>
  );
}

export const States = meta.story({ render: () => <NativeStates /> });

export const Schedule = meta.story({
  render: () => (
    <fieldset>
      <legend>Envoi</legend>
      {[
        { help: "À midi", label: "Chaque jour" },
        { help: "Le lundi", label: "Chaque semaine" },
        { help: "Le premier du mois", label: "Chaque mois" },
      ].map(({ help, label }, index) => (
        <Box key={label}>
          <Box
            aria-describedby={"tip" + index}
            as="input"
            clipPath="inset(50%)"
            defaultChecked={index === 0}
            disabled={index === 2}
            id={"time" + index}
            name="time"
            position="absolute"
            type="radio"
            value={label}
          />
          <BaseRadioCheckboxLabel disabled={index === 2} htmlFor={"time" + index}>
            <BaseRadioCheckboxControl
              _boxChild={{ visibility: "hidden" }}
              _checkedSiblingAndBoxChild={{ visibility: "visible" }}
              borderRadius="borderRadiusCircle"
              disabled={index === 2}
              type="radio"
            >
              <span>●</span>
            </BaseRadioCheckboxControl>
            <BaseRadioCheckboxLabelText>{label}</BaseRadioCheckboxLabelText>
          </BaseRadioCheckboxLabel>
          <BaseRadioCheckboxHelpText helpTextId={"tip" + index}>{help}</BaseRadioCheckboxHelpText>
        </Box>
      ))}
    </fieldset>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Box>
      <Box
        aria-describedby="help"
        as="input"
        clipPath="inset(50%)"
        id="email"
        position="absolute"
        type="checkbox"
      />
      <BaseRadioCheckboxLabel
        element="EMAIL"
        htmlFor="email"
        i18nOptionalLabel="(facultatif)"
        optional
      >
        <BaseRadioCheckboxControl
          _boxChild={{ visibility: "hidden" }}
          _checkedSibling={{
            backgroundColor: "colorBackgroundError",
            borderColor: "colorBorderError",
            color: "colorTextInverse",
          }}
          _checkedSiblingAndBoxChild={{ visibility: "visible" }}
          applyHoverStyles
          borderRadius="borderRadius20"
          element="CHECK"
        >
          <span>✓</span>
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText color="colorTextSuccess" element="NAME">
          Recevoir les offres
        </BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      <BaseRadioCheckboxHelpText element="DETAIL" helpTextId="help" marginInlineStart="space80">
        Un message par semaine.
      </BaseRadioCheckboxHelpText>
    </Box>
  ),
});

export const ReactAria = meta.story({
  render: () => (
    <Stack gap="space30" orientation="vertical">
      {[
        { label: "SMS" },
        { isIndeterminate: true, label: "Email" },
        { defaultSelected: true, isInvalid: true, label: "Voice" },
        { defaultSelected: true, isDisabled: true, label: "Fax" },
      ].map(({ label, ...props }) => (
        <Checkbox key={label} {...props}>
          {({ isIndeterminate, isSelected }) => (
            <Box as="span" display="flex">
              <BaseRadioCheckboxControl borderRadius="borderRadius20">
                {isIndeterminate ? "−" : isSelected ? "✓" : ""}
              </BaseRadioCheckboxControl>
              <BaseRadioCheckboxLabelText>{label}</BaseRadioCheckboxLabelText>
            </Box>
          )}
        </Checkbox>
      ))}
    </Stack>
  ),
});
