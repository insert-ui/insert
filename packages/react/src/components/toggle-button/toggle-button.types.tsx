import { ToggleButton } from "./index.ts";

// @ts-expect-error Selection determines aria-pressed.
<ToggleButton aria-pressed>Follow</ToggleButton>;

// @ts-expect-error Choose controlled or uncontrolled selection.
<ToggleButton defaultSelected isSelected>
  Follow
</ToggleButton>;

// @ts-expect-error Primary buttons do not have a selected state.
<ToggleButton variant="primary">Follow</ToggleButton>;

// @ts-expect-error Icon sizes cannot fill the container.
<ToggleButton fullWidth size="circle">
  Follow
</ToggleButton>;
