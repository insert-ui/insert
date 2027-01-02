import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxHelpText,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
  Box,
} from "@insert-ui/react";
import { useId } from "react";

export default function CustomizeTheParts() {
  const id = useId();

  return (
    <>
      <Box
        aria-describedby={id + "-help"}
        as="input"
        clipPath="inset(50%)"
        defaultChecked
        id={id}
        position="absolute"
        type="checkbox"
      />
      <BaseRadioCheckboxLabel element="fee" htmlFor={id}>
        <BaseRadioCheckboxControl
          _boxChild={{ visibility: "hidden" }}
          _checkedSibling={{
            backgroundColor: "colorBackgroundError",
            borderColor: "colorBorderError",
            color: "colorTextInverse",
          }}
          _checkedSiblingAndBoxChild={{ visibility: "visible" }}
          element="fi"
        >
          <span>✓</span>
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText color="colorTextSuccess" element="fo">
          Label
        </BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      <BaseRadioCheckboxHelpText
        element="fum"
        helpTextId={id + "-help"}
        marginInlineStart="space90"
      >
        Help Text
      </BaseRadioCheckboxHelpText>
    </>
  );
}
