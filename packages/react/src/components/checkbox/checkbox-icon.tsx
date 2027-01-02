import IconCheck from "@tabler/icons-react/icons/IconCheck";
import IconMinus from "@tabler/icons-react/icons/IconMinus";
import { Icon, type IconProps } from "../icon/index.ts";

export type CheckboxIconProps = Omit<IconProps, "as" | "icon" | "decorative" | "title"> & {
  checked?: boolean;
  element?: string;
  indeterminate?: boolean;
};

export function CheckboxIcon({
  checked,
  element = "CHECKBOX_ICON",
  hidden,
  indeterminate,
  ...props
}: CheckboxIconProps) {
  if (hidden || (!checked && !indeterminate)) {
    return null;
  }

  return (
    <Icon
      size="sizeIcon10"
      {...props}
      data-paste-element={element}
      decorative
      icon={indeterminate ? IconMinus : IconCheck}
    />
  );
}
