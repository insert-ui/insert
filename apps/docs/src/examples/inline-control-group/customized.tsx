import { Box, Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function Customized() {
  return (
    <Box
      backgroundColor="colorBackgroundBody"
      {...{
        '& [data-paste-element$="_ERROR_TEXT_WRAPPER"]': { marginTop: "space60" },
        '& [data-paste-element$="_FIELD"]': {
          backgroundColor: "colorBackgroundSuccessWeakest",
          color: "colorTextSuccess",
        },
        '& [data-paste-element$="_SET"]': { marginInlineStart: "space60" },
      }}
    >
      {[undefined, "LOCAL_OPTIONS"].map((element) => (
        <InlineControlGroup
          element={element}
          errorText="Select a capability to continue."
          key={element ?? "default"}
          legend={element ? "Custom element name" : "Default element name"}
          margin="space60"
        >
          <Checkbox>Voice</Checkbox>
          <Checkbox>SMS</Checkbox>
          <Checkbox>Fax</Checkbox>
        </InlineControlGroup>
      ))}
    </Box>
  );
}
