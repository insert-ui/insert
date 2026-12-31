import { Box, Button, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

export default function Cart() {
  const [count, setCount] = useState(0);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
      <Button onPress={() => setCount(count + 1)} size="small" variant="secondary">
        <Icon decorative icon={IconPlus} />
        Add to cart
      </Button>
      <output>Items in cart: {count}</output>
    </Box>
  );
}
