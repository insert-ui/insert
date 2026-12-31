import { Box, Button, Icon, Text } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

export default function CartLabels() {
  const [count, setCount] = useState(0);

  return (
    <Box display="grid" gap="space60" gridTemplateColumns={["1fr", "1fr 1fr"]}>
      <Box as="figure" margin="space0">
        <Icon icon={IconPlus} title="Add to cart" />
        <Text as="figcaption">
          The title “Add to cart” tells a screen reader user what the plus means.
        </Text>
      </Box>
      <Box as="figure" margin="space0">
        <Icon icon={IconPlus} title="Plus" />
        <Text as="figcaption">The title “Plus” can only describe the shape.</Text>
      </Box>
      <Box as="figure" margin="space0">
        <Text alignItems="center" display="flex" gap="space20">
          <Icon decorative icon={IconPlus} />
          Add to cart
        </Text>
        <Text as="figcaption">The visible label explains what you can do.</Text>
      </Box>
      <Box as="figure" margin="space0">
        <Icon decorative icon={IconPlus} />
        <Text as="figcaption">A plus alone could also mean “Zoom in” or “Increase quantity”.</Text>
      </Box>
      <Box as="figure" display="grid" gap="space20" justifyItems="start" margin="space0">
        <Button onPress={() => setCount(count + 1)} variant="primary">
          <Icon decorative icon={IconPlus} />
          Add to cart
        </Button>
        <output>Items in cart: {count}</output>
        <Text as="figcaption">Tab to the button and press Space to add an item.</Text>
      </Box>
      <Box as="figure" margin="space0">
        <Icon decorative icon={IconPlus} />
        <Text as="figcaption">
          If only the icon handled clicks, keyboard users could not add an item.
        </Text>
      </Box>
    </Box>
  );
}
