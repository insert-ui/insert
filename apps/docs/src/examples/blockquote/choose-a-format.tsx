import {
  Blockquote,
  BlockquoteCitation,
  BlockquoteContent,
  Callout,
  CalloutHeading,
  CalloutText,
  ExampleText,
  Table,
  THead,
  TBody,
  Tr,
  Th,
  Td,
} from "@insert-ui/react";

export default function ChooseAFormat() {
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
          <Th scope="row">Example Text</Th>
          <Td>Show what someone could enter in this context.</Td>
          <Td>
            <ExampleText>
              This is an Example Text that guides users on how to respond to a system
            </ExampleText>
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
