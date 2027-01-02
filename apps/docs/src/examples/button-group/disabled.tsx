import { Box, Button, ButtonGroup, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import IconEdit from "@tabler/icons-react/icons/IconEdit";
import IconFileExport from "@tabler/icons-react/icons/IconFileExport";
import IconTrash from "@tabler/icons-react/icons/IconTrash";

export default function FileActions() {
  return (
    <Box
      aria-label="Unavailable file actions"
      overflowX="auto"
      padding="space30"
      role="region"
      tabIndex={0}
    >
      <ButtonGroup aria-label="File actions" attached>
        <Button disabled variant="secondary">
          <Icon decorative icon={IconPlus} />
          Add
        </Button>
        <Button disabled variant="secondary">
          <Icon decorative icon={IconEdit} />
          Edit
        </Button>
        <Button disabled variant="secondary">
          <Icon decorative icon={IconFileExport} />
          Export
        </Button>
        <Button disabled variant="destructive_secondary">
          <Icon decorative icon={IconTrash} />
          Delete
        </Button>
      </ButtonGroup>
    </Box>
  );
}
