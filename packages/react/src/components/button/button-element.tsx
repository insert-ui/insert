import type { ComponentPropsWithRef, JSX, MouseEvent } from "react";
import { mergeProps } from "react-aria/mergeProps";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  type PressEvent,
} from "react-aria-components/Button";
import { Link as AriaLink, type LinkProps as AriaLinkProps } from "react-aria-components/Link";

export type PressEvents = Pick<
  AriaButtonProps,
  "onPress" | "onPressChange" | "onPressEnd" | "onPressStart" | "onPressUp"
>;

// React Aria keeps some of these active on a pending button. A native disabled button has none.
const activationHandlers = {
  onAuxClick: undefined,
  onClick: undefined,
  onDoubleClick: undefined,
  onKeyDown: undefined,
  onKeyUp: undefined,
  onMouseDown: undefined,
  onMouseUp: undefined,
  onPointerDown: undefined,
  onPointerUp: undefined,
  onPress: undefined,
  onTouchEnd: undefined,
  onTouchStart: undefined,
} satisfies Partial<ActionElementProps>;

// Enter in a text field clicks the form's submit button, so this also stops that submission.
function blockClick(event: MouseEvent): void {
  event.preventDefault();
  event.stopPropagation();
}

interface ActionElementProps extends ComponentPropsWithRef<"button">, PressEvents {
  isPending: boolean;
}

export function ActionElement({ isPending, ...props }: ActionElementProps): JSX.Element {
  const {
    children,
    className,
    disabled,
    id,
    onClick,
    onPress,
    onPressChange,
    onPressEnd,
    onPressStart,
    onPressUp,
    ref,
    slot,
    style,
    tabIndex,
    type = "button",
    ...native
  } = isPending ? { ...props, ...activationHandlers, onClickCapture: blockClick } : props;

  // React Aria cancels the keyboard click on type="button". A native popover needs
  // a real click. Submit and reset already get one, which the app can cancel.
  const opensPopover = type === "button" && Boolean(native.popoverTarget);
  const useAriaClick = type === "button" && !opensPopover;

  // The keyboard click runs inside onPress, where React Aria skips its usual stopPropagation.
  function clickPopover(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation();
    onClick?.(event);
  }

  function pressPopover(event: PressEvent): void {
    if (event.pointerType === "keyboard") {
      // SAFETY: The render prop below always uses a native button as the press target.
      (event.target as HTMLButtonElement).click();
    }

    onPress?.(event);
  }

  const nativeClick = opensPopover ? clickPopover : onClick;

  return (
    <AriaButton
      className={className}
      id={id}
      isDisabled={disabled}
      isPending={isPending}
      // SAFETY: The render prop always uses a button. React Aria accepts any element.
      onClick={useAriaClick ? (onClick as AriaButtonProps["onClick"]) : undefined}
      onPress={opensPopover ? pressPopover : onPress}
      onPressChange={onPressChange}
      onPressEnd={onPressEnd}
      onPressStart={onPressStart}
      onPressUp={onPressUp}
      ref={ref}
      // React Aria drops attributes that it does not know and changes key events, so native props go
      // straight to the element.
      render={(aria) => (
        <button
          {...mergeProps(native, useAriaClick ? {} : { onClick: nativeClick }, aria)}
          tabIndex={tabIndex ?? aria.tabIndex}
          // oxlint-disable-next-line react/button-has-type -- The default is "button".
          type={type}
        />
      )}
      slot={slot}
      style={style}
    >
      {children}
    </AriaButton>
  );
}

interface AnchorElementProps extends Omit<ComponentPropsWithRef<"a">, "children">, PressEvents {
  children: AriaLinkProps["children"];
}

export function AnchorElement({
  children,
  className,
  href,
  id,
  onPress,
  onPressChange,
  onPressEnd,
  onPressStart,
  onPressUp,
  ref,
  slot,
  style,
  tabIndex,
  ...native
}: AnchorElementProps): JSX.Element {
  return (
    <AriaLink
      className={className}
      href={href}
      id={id}
      onPress={onPress}
      onPressChange={onPressChange}
      onPressEnd={onPressEnd}
      onPressStart={onPressStart}
      onPressUp={onPressUp}
      ref={ref}
      render={(aria) => <a {...mergeProps(native, aria)} tabIndex={tabIndex ?? aria.tabIndex} />}
      slot={slot}
      style={style}
    >
      {children}
    </AriaLink>
  );
}
