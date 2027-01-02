import { Box, InlineControlGroup } from "@insert-ui/react";

export default function PickerLayout() {
  return (
    <Box display="grid" gap="space60">
      {(["vertical", "horizontal"] as const).map((orientation) => (
        <InlineControlGroup
          {...{ '& [data-paste-element="INLINE_CONTROL_GROUP_FIELD"]': { display: "grid" } }}
          fieldStyleProps={{
            marginRight: orientation === "horizontal" ? "space30" : undefined,
            marginTop: orientation === "vertical" ? "space30" : "space40",
          }}
          key={orientation}
          legend={orientation === "vertical" ? "Primary line" : "Backup line"}
          orientation={orientation}
        >
          {["Local", "Toll-free with international support"].map((option) => (
            <Box
              as="label"
              backgroundColor="colorBackground"
              display="block"
              key={option}
              padding="space30"
            >
              <input name={orientation} type="radio" /> {option}
            </Box>
          ))}
        </InlineControlGroup>
      ))}
    </Box>
  );
}
