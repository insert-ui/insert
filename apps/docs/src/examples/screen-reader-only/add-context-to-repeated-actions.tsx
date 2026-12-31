import { Box, Button, ScreenReaderOnly, Text } from "@insert-ui/react";
import { useState } from "react";

const numbers = [
  { location: "Mabank, TX", number: "+1 (903) 555-0101" },
  { location: "Adairsville, GA", number: "+1 (470) 555-0102" },
  { location: "Hamburg, PA", number: "+1 (484) 555-0103" },
];

export default function PhoneNumbers() {
  const [selected, setSelected] = useState<string>();

  return (
    <Box display="grid" overflowX="auto">
      <Box
        as="table"
        backgroundColor="colorBackgroundBodyElevation"
        borderCollapse="collapse"
        fontSize={["fontSize20", "fontSize30"]}
      >
        <caption>Local numbers</caption>
        <thead>
          <tr>
            <Box as="th" padding={["space10", "space30"]} scope="col" textAlign="start">
              Number
            </Box>
            <Box as="th" padding={["space10", "space30"]} scope="col" textAlign="start">
              Type
            </Box>
            <Box as="th" padding={["space10", "space30"]} scope="col" textAlign="start">
              Monthly fee
            </Box>
            <th scope="col">
              <ScreenReaderOnly>Actions</ScreenReaderOnly>
            </th>
          </tr>
        </thead>
        <tbody>
          {numbers.map(({ location, number }) => (
            <Box
              _focusWithin={{ backgroundColor: "colorBackgroundPrimaryWeakest" }}
              _hover={{ backgroundColor: "colorBackgroundPrimaryWeakest" }}
              as="tr"
              key={number}
            >
              <Box as="th" padding={["space10", "space30"]} scope="row" textAlign="start">
                <strong>{number}</strong>
                <Text
                  color="colorTextWeak"
                  fontSize={["fontSize20", "fontSize30"]}
                  fontWeight="fontWeightNormal"
                >
                  {location}
                </Text>
              </Box>
              <Box as="td" padding={["space10", "space30"]}>
                local
              </Box>
              <Box as="td" padding={["space10", "space30"]}>
                $1.00
              </Box>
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
            </Box>
          ))}
        </tbody>
      </Box>
      <Box marginTop="space40" role="status">
        {selected && `Selected ${selected} for purchase`}
      </Box>
    </Box>
  );
}
