import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  EditableCodeBlockWrapper,
  Box,
  Heading,
  Paragraph,
  Stack,
} from "@insert-ui/react";

export default function GenericErrorExample() {
  return (
    <Stack gap="space40" orientation="vertical">
      <Box
        backgroundColor="colorBackgroundErrorWeakest"
        color="colorTextErrorStrong"
        padding="space50"
        role="alert"
      >
        <Heading as="h4" variant="heading40">
          401 Unauthorized Request
        </Heading>
        <Paragraph marginBottom="space0">Please provide a valid API key.</Paragraph>
      </Box>
      <EditableCodeBlockWrapper>
        <EditableCodeBlockHeader as="h4">Generic error example</EditableCodeBlockHeader>
        <EditableCodeBlock
          defaultLanguage="typescript"
          defaultValue="const API_KEY = null;"
          height="45vh"
          i18nLoadingLabel="Loading code…"
        />
      </EditableCodeBlockWrapper>
    </Stack>
  );
}
