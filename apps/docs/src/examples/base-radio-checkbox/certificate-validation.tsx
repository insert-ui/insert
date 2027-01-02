import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxHelpText,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
  Box,
} from "@insert-ui/react";
import { useId } from "react";

export default function CertificateValidation() {
  const id = useId();

  return (
    <>
      <Box
        aria-describedby={id + "-help"}
        as="input"
        clipPath="inset(50%)"
        defaultChecked
        id={id}
        name="validation"
        position="absolute"
        type="checkbox"
        value="enabled"
      />
      <BaseRadioCheckboxLabel htmlFor={id}>
        <BaseRadioCheckboxControl
          _boxChild={{ visibility: "hidden" }}
          _checkedSiblingAndBoxChild={{ visibility: "visible" }}
          borderRadius="borderRadius20"
        >
          <span>✓</span>
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText>Enable SSL certificate validation</BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      <BaseRadioCheckboxHelpText helpTextId={id + "-help"}>
        Check the certificate on every request from Twilio.
      </BaseRadioCheckboxHelpText>
    </>
  );
}
