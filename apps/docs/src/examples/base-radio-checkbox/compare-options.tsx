import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxLabel,
  Box,
  BaseRadioCheckboxLabelText,
} from "@insert-ui/react";
import { useId, useState } from "react";

export default function CompareOptions() {
  const group = useId();
  const [hovered, setHovered] = useState<string>();

  return (
    <>
      {(["radio", "checkbox"] as const).map((type) => (
        <Box as="fieldset" border="none" key={type} margin="space0" padding="space0">
          <legend>{type === "radio" ? "Choose a website" : "Choose channels"}</legend>
          {(type === "radio"
            ? ["My first site", "Test site", "ACME"]
            : ["SMS", "Voice", "WhatsApp", "Email"]
          ).map((name) => {
            const id = group + name.replaceAll(" ", "-");

            return (
              <Box
                borderColor="colorBorder"
                borderStyle="solid"
                borderWidth="borderWidth10"
                display="flex"
                key={id}
                marginBlock="space20"
                onMouseEnter={() => setHovered(id)}
                onMouseLeave={() => setHovered(undefined)}
                padding="space30"
              >
                <Box
                  as="input"
                  clipPath="inset(50%)"
                  id={id}
                  name={group + type}
                  position="absolute"
                  type={type}
                  value={name}
                />
                <BaseRadioCheckboxLabel flexGrow={1} htmlFor={id}>
                  <BaseRadioCheckboxControl
                    _boxChild={{ visibility: "hidden" }}
                    _checkedSiblingAndBoxChild={{ visibility: "visible" }}
                    applyHoverStyles={hovered === id}
                    borderRadius={type === "radio" ? "borderRadiusCircle" : "borderRadius20"}
                    type={type}
                  >
                    <span>{type === "radio" ? "●" : "✓"}</span>
                  </BaseRadioCheckboxControl>
                  <BaseRadioCheckboxLabelText>{name}</BaseRadioCheckboxLabelText>
                </BaseRadioCheckboxLabel>
              </Box>
            );
          })}
        </Box>
      ))}
    </>
  );
}
