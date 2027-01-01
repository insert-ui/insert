import { Box, SiblingBox, Stack } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "SiblingBox" });

export const Checkboxes = meta.story({
  render: () => (
    <Stack gap="space50" orientation="vertical">
      {[
        { label: "Available" },
        { checked: true, label: "Selected" },
        { disabled: true, label: "Mixed", mixed: true },
        { checked: true, disabled: true, label: "Disabled" },
        { invalid: true, label: "Invalid" },
        { checked: true, disabled: true, invalid: true, label: "Invalid and disabled" },
      ].map(({ checked, disabled, invalid, label, mixed }) => {
        const id = label.replaceAll(" ", "-");

        return (
          <Box key={label}>
            <Box
              aria-checked={mixed ? "mixed" : undefined}
              aria-invalid={invalid}
              as="input"
              clipPath="inset(50%)"
              defaultChecked={checked}
              disabled={disabled}
              id={id}
              position="absolute"
              ref={(input) => {
                if (input) {
                  input.indeterminate = Boolean(mixed);
                }
              }}
              size="sizeSquare60"
              type="checkbox"
            />
            <Box alignItems="center" as="label" display="flex" gap="space30" htmlFor={id}>
              <SiblingBox
                _activeSibling={{ transform: "scale(0.9)" }}
                _boxChild={{ visibility: "hidden" }}
                _checkedAndActiveSibling={{ transform: "scale(0.95)" }}
                _checkedAndDisabledSibling={{ borderStyle: "dashed" }}
                _checkedAndFocusSibling={{ outlineOffset: "4px" }}
                _checkedAndHoverSibling={{ borderStyle: "dashed" }}
                _checkedAndInvalidAndDisabledSibling={{ borderStyle: "dotted" }}
                _checkedAndInvalidAndHoverSibling={{ borderStyle: "dotted" }}
                _checkedAndInvalidSibling={{ borderColor: "colorBorderErrorStrong" }}
                _checkedSibling={{ fontWeight: "fontWeightBold" }}
                _checkedSiblingAndBoxChild={{ visibility: "visible" }}
                _disabledSibling={{ cursor: "not-allowed" }}
                _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
                _hoverSibling={{ borderStyle: "dashed" }}
                _invalidAndDisabledSibling={{ borderColor: "colorBorderError" }}
                _invalidAndHoverSibling={{ borderColor: "colorBorderErrorStrong" }}
                _invalidSibling={{ borderColor: "colorBorderError" }}
                as="span"
                border="2px solid currentColor"
                borderRadius="borderRadius20"
                size="sizeSquare60"
              >
                <span>{mixed ? "−" : "✓"}</span>
              </SiblingBox>
              {label}
            </Box>
          </Box>
        );
      })}
    </Stack>
  ),
});

export const RadioAndFile = meta.story({
  render: () => (
    <Stack gap="space50" orientation="vertical">
      <Box>
        <Box
          as="input"
          clipPath="inset(50%)"
          id="daily"
          position="absolute"
          size="sizeSquare60"
          type="radio"
        />
        <Box alignItems="center" as="label" display="flex" gap="space30" htmlFor="daily">
          <SiblingBox
            _boxChild={{ visibility: "hidden" }}
            _checkedSiblingAndBoxChild={{ visibility: "visible" }}
            _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
            as="span"
            border="2px solid currentColor"
            borderRadius="borderRadiusCircle"
            size="sizeSquare60"
            type="radio"
          >
            <span>●</span>
          </SiblingBox>
          Daily summary
        </Box>
      </Box>
      <Box>
        <Box
          as="input"
          clipPath="inset(50%)"
          id="photo"
          position="absolute"
          size="sizeSquare60"
          type="file"
        />
        <label htmlFor="photo">
          <SiblingBox
            _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
            aria-hidden={false}
            as="span"
            border="1px solid currentColor"
            padding="space30"
            type="file"
          >
            Upload a photo
          </SiblingBox>
        </label>
      </Box>
    </Stack>
  ),
});
