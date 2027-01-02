import {
  Callout,
  CalloutHeading,
  CalloutText,
  Blockquote,
  BlockquoteCitation,
  BlockquoteContent,
  Box,
  CodeBlock,
  ExampleText,
  HelpText,
  InlineCode,
  InputBox,
  TBody,
  THead,
  Table,
  Td,
  Th,
  Tr,
} from "@insert-ui/react";
import { useId } from "react";

export default function ChooseAFormat() {
  const id = useId();

  return (
    <Table aria-label="Ways to make text stand out" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">Component</Th>
          <Th scope="col">When to use it</Th>
          <Th scope="col" width="size40">
            Example
          </Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Th scope="row">Example Text</Th>
          <Td>Show what someone could enter in this context.</Td>
          <Td>
            <ExampleText>
              This is an Example Text that guides users on how to respond to a system
            </ExampleText>
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Blockquote</Th>
          <Td>Quote an outside source or share customer feedback.</Td>
          <Td>
            <Blockquote marginBottom="space0">
              <BlockquoteContent>
                This is a Blockquote pulled from an outside source.
              </BlockquoteContent>
              <BlockquoteCitation author="Google" />
            </Blockquote>
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Code Block</Th>
          <Td>Display a block of code or a command to copy into a terminal.</Td>
          <Td>
            <CodeBlock
              code="const accountSID = process.env.TWILIO_ACCOUNT_SID"
              i18nCopyLabelAfter="Copied!"
              i18nCopyLabelBefore="Copy code block"
              i18nCopyLabelError="Copy failed. Select and copy the code manually."
              language="javascript"
              variant="single-line"
              wrapLines
            />
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Inline Code</Th>
          <Td>Identify a variable or a function call in a sentence.</Td>
          <Td>
            <InlineCode>console.log(mySustainabilityGoals)</InlineCode>
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Help Text</Th>
          <Td>Explain what a field accepts below the field to prevent errors.</Td>
          <Td>
            <label htmlFor={id}>Email address (required)</label>
            <InputBox>
              <Box
                aria-describedby={id + "-help"}
                as="input"
                background="none"
                border="none"
                color="colorText"
                flex="1"
                id={id}
                minWidth="size0"
                name="email_address"
                padding="space30"
                placeholder="example@twilio.com"
                required
                type="email"
              />
            </InputBox>
            <HelpText id={id + "-help"} marginTop="space0">
              Use your work email address.
            </HelpText>
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Callout</Th>
          <Td>Draw attention to other important information.</Td>
          <Td>
            <Callout i18nLabel="Information" variant="neutral">
              <CalloutHeading as="h4">Heads up!</CalloutHeading>
              <CalloutText>This is some information you need to know.</CalloutText>
            </Callout>
          </Td>
        </Tr>
      </TBody>
    </Table>
  );
}
