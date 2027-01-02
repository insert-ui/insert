import { Badge, Box } from "@insert-ui/react";

export default function UseOneLineExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box>
        <strong>Do</strong>{" "}
        <Badge as="span" variant="new">
          Inline badge
        </Badge>
      </Box>
      <Box>
        <strong>Avoid</strong>{" "}
        <Badge as="span" variant="new">
          <span>
            This
            <br /> is <br />
            not ideal
          </span>
        </Badge>
      </Box>
    </Box>
  );
}
