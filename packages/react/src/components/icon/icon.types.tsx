import { Icon, type IconProps } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { createRef } from "react";

const plus = { decorative: true, icon: IconPlus } satisfies IconProps;

void (
  <Icon {...plus} ref={createRef<HTMLSpanElement>()} size={["sizeIcon10", null, "sizeIcon40"]} />
);

void (<Icon icon={IconPlus} title="Add" />);

void (<Icon decorative={false} icon={IconPlus} title="Add" />);

// @ts-expect-error The app must state whether the icon adds meaning.
void (<Icon icon={IconPlus} />);

// @ts-expect-error A decorative icon cannot have a title.
void (<Icon {...plus} title="Add" />);

// @ts-expect-error A meaningful icon needs a title.
void (<Icon decorative={false} icon={IconPlus} />);

// @ts-expect-error Use an icon token at each breakpoint.
void (<Icon {...plus} size={{ base: "sizeIcon10", md: "size40" }} />);

// @ts-expect-error Color takes text color tokens.
void (<Icon {...plus} color="colorBackgroundBody" />);

// @ts-expect-error Pass the component, not an element.
void (<Icon decorative icon={<IconPlus />} />);
