import { Box, Button, ScreenReaderOnly } from "@insert-ui/react";
import { useState } from "react";

const numbers = ["+1 (415) 555-0101", "+1 (415) 555-0102", "+1 (415) 555-0103"];

export default function PhoneNumbers() {
  const [selected, setSelected] = useState<string>();

  return (
    <Box display="grid">
      <Box as="table" textAlign="start">
        <caption>Local numbers</caption>
        <thead>
          <tr>
            <th scope="col">Number</th>
            <th scope="col">Monthly fee</th>
            <th scope="col">
              <ScreenReaderOnly>Actions</ScreenReaderOnly>
            </th>
          </tr>
        </thead>
        <tbody>
          {numbers.map((number) => (
            <tr key={number}>
              <th scope="row">{number}</th>
              <td>$1.00</td>
              <Box as="td" padding="space30">
                <Button
                  _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "4px" }}
                  onPress={() => setSelected(number)}
                  size="small"
                  variant="secondary"
                >
                  Buy <ScreenReaderOnly>{number}</ScreenReaderOnly>
                </Button>
              </Box>
            </tr>
          ))}
        </tbody>
      </Box>
      <Box marginTop="space40" role="status">
        {selected && `Selected ${selected} for purchase`}
      </Box>
    </Box>
  );
}
