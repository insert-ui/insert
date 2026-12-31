import { Box, Button, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import IconMinus from "@tabler/icons-react/icons/IconMinus";
import IconX from "@tabler/icons-react/icons/IconX";
import { useState } from "react";

export default function CartActions() {
  const [small, setSmall] = useState(false);
  const [count, setCount] = useState(2);

  function add() {
    setCount(count + 1);
  }

  function remove() {
    setCount(Math.max(0, count - 1));
  }

  function clear() {
    setCount(0);
  }

  return (
    <Box display="grid" gap="space50">
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space50">
        <Button aria-label="Add item" onPress={add} size="reset" variant="primary_icon">
          <Icon decorative icon={IconPlus} size="sizeIcon10" />
        </Button>
        <Button aria-label="Clear cart" onPress={clear} size="reset" variant="secondary_icon">
          <Icon decorative icon={IconX} size="sizeIcon40" />
        </Button>
        <Button aria-label="Remove item" onPress={remove} size="reset" variant="destructive_icon">
          <Icon decorative icon={IconMinus} size="sizeIcon80" />
        </Button>
      </Box>
      <Box alignItems="center" as="label" display="flex" gap="space20">
        <input
          checked={small}
          onChange={(event) => setSmall(event.currentTarget.checked)}
          type="checkbox"
        />
        Small buttons
      </Box>
      {([small ? "icon_small" : "icon", small ? "circle_small" : "circle"] as const).map((size) => (
        <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30" key={size}>
          <Button aria-label={`Add one item (${size})`} onPress={add} size={size} variant="primary">
            <Icon decorative icon={IconPlus} />
          </Button>
          <Button
            aria-label={`Add two items (${size})`}
            onPress={() => setCount(count + 2)}
            size={size}
            variant="secondary"
          >
            <Icon decorative icon={IconPlus} />
          </Button>
          <Button
            aria-label={`Clear cart (${size})`}
            onPress={clear}
            size={size}
            variant="destructive"
          >
            <Icon decorative icon={IconX} />
          </Button>
          <Button
            aria-label={`Remove item (${size})`}
            onPress={remove}
            size={size}
            variant="destructive_secondary"
          >
            <Icon decorative icon={IconMinus} />
          </Button>
        </Box>
      ))}
      <output>Items in cart: {count}</output>
    </Box>
  );
}
