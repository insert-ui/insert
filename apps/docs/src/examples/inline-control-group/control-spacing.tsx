import { Box, InlineControlGroup } from "@insert-ui/react";

export default function ControlSpacing() {
  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gap="space40"
      gridTemplateColumns={["1fr", null, "repeat(2, minmax(0, 1fr))"]}
      padding="space50"
    >
      {[false, true].map((showError) => (
        <Box key={String(showError)}>
          <Box backgroundColor="colorBackground">Available numbers</Box>
          {(["vertical", "horizontal"] as const).map((orientation) => (
            <Box key={orientation}>
              <InlineControlGroup
                errorText={showError && "Select a capability to continue."}
                helpText="Choose at least one capability."
                i18nRequiredLabel="Required"
                legend={orientation === "vertical" ? "Local capabilities" : "Mobile capabilities"}
                orientation={orientation}
                required
              >
                <label>
                  <input type="checkbox" /> Voice
                </label>
                <label>
                  <input type="checkbox" /> SMS
                </label>
                <label>
                  <input type="checkbox" /> Fax
                </label>
              </InlineControlGroup>
              <Box backgroundColor="colorBackground">End of list</Box>
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  );
}
