import { Box, ExampleText, HelpText, InputBox } from "@insert-ui/react";
import { useId, useState, useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

export default function DescribeAField() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const id = useId();
  const help = id + "-help";
  const example = id + "-example";
  const [showExample, setShowExample] = useState(true);

  return (
    <Box display="grid" gap="space30" gridTemplateColumns="minmax(0, 1fr)">
      <label htmlFor={id}>Work email address (required)</label>
      <InputBox>
        <Box
          aria-describedby={showExample ? `${help} ${example}` : help}
          as="input"
          background="none"
          border="none"
          color="colorText"
          flex="1"
          fontFamily="fontFamilyText"
          fontSize="fontSize30"
          id={id}
          minWidth="size0"
          name="email"
          padding="space30"
          required
          type="email"
        />
      </InputBox>
      <HelpText id={help} marginTop="space0">
        Use the address your employer gave you.
      </HelpText>
      {showExample && (
        <span id={example}>
          For example, <ExampleText>alex@example.com</ExampleText>
        </span>
      )}
      <label>
        <input
          checked={showExample}
          disabled={!hydrated}
          onChange={(event) => setShowExample(event.currentTarget.checked)}
          type="checkbox"
        />{" "}
        Show an example
      </label>
    </Box>
  );
}
