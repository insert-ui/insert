import { Button } from "../button/index.ts";
import { ButtonGroup } from "./index.ts";

const actions = [<Button key="save">Save</Button>, <Button key="cancel">Cancel</Button>];

// @ts-expect-error Paste's customization registry is not part of Insert.
<ButtonGroup element="FILE_ACTIONS">{actions}</ButtonGroup>;

// @ts-expect-error ButtonGroup always renders a div.
<ButtonGroup as="span">{actions}</ButtonGroup>;
