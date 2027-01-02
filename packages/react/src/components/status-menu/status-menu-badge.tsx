import type { JSX } from "react";
import { splitCssProps } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { MenuBadgeContent, type MenuBadgeContentProps } from "../menu/index.ts";
import { StatusBadge, type StatusBadgeVariants } from "../status-badge/index.ts";

export type StatusMenuBadgeProps = MenuBadgeContentProps & {
  element?: string;
  variant: StatusBadgeVariants;
};

export function StatusMenuBadge({
  className,
  element = "STATUS_MENU_BADGE",
  style,
  variant,
  ...props
}: StatusMenuBadgeProps): JSX.Element {
  const [styles, trigger] = splitCssProps(props);
  // SAFETY: splitCssProps widens the checked input to all Panda properties, including size.
  const badgeStyles = styles as Omit<StyleProps, "size">;

  return (
    <StatusBadge
      {...badgeStyles}
      className={className}
      element={element}
      hidden={props.hidden}
      style={style}
      variant={variant}
    >
      <MenuBadgeContent {...trigger} />
    </StatusBadge>
  );
}
