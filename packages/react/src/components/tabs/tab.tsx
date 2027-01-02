"use client";

import { useContext, type JSX, type Ref } from "react";
import { Tab as AriaTab, type TabProps as AriaTabProps } from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";
import { Part, TabAppearance, translateProps, type PartProps } from "./tabs.tsx";

export type TabProps = Omit<PartProps<AriaTabProps>, "ref" | "href" | "aria-disabled"> &
  (
    | { href: NonNullable<AriaTabProps["href"]>; ref?: Ref<HTMLAnchorElement> }
    | { href?: undefined; ref?: Ref<HTMLDivElement> }
  );

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: { cursor: "not-allowed" },
    _focusVisible: { outline: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    cursor: "pointer",
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight30",
    paddingX: "space50",
    paddingY: "space30",
    position: "relative",
    transition: "border-color 100ms ease, color 100ms ease",
  },
  compoundVariants: [
    {
      axis: "horizontal",
      css: {
        _selected: {
          backgroundColor: "colorBackgroundBody",
          borderBottomColor: "colorBorderWeakest",
          borderColor: "colorBorderWeak",
          boxShadow: "shadowBorderTopPrimary",
        },
        _selected_hover: {
          boxShadow: "shadowBorderTopPrimaryStrongest",
          color: "colorTextPrimaryStronger",
        },
      },
      tone: "normal",
    },
    {
      axis: "horizontal",
      css: {
        _hover: { borderBottomColor: "colorBorderInverseStrong" },
        _selected: {
          backgroundColor: "colorBackgroundInverse",
          borderBottomColor: "colorBorderInverseWeakest",
          borderColor: "colorBorderInverse",
          boxShadow: "shadowBorderTopInverseStrongest",
        },
        _selected_hover: { boxShadow: "shadowBorderTopPrimary" },
      },
      tone: "inverse",
    },
    {
      axis: "vertical",
      css: {
        _hover: { color: "colorTextLinkStronger" },
        _selected: { color: "colorTextLink" },
        _selected_after: { backgroundColor: "colorBackgroundPrimary" },
        _selected_hover_after: { backgroundColor: "colorBackgroundPrimaryStrongest" },
      },
      tone: "normal",
    },
    {
      axis: "vertical",
      css: {
        _hover: { boxShadow: "shadowBorderRightInverseStrong" },
        _selected_after: { backgroundColor: "colorBackgroundInverseStrongest" },
        _selected_hover_after: { backgroundColor: "colorBackgroundPrimary" },
      },
      tone: "inverse",
    },
  ],
  variants: {
    axis: {
      horizontal: {
        _focusVisible: { borderColor: "colorBorderPrimary" },
        borderBottomWidth: "borderWidth20",
        borderColor: "[transparent]",
        borderStyle: "solid",
        borderTopLeftRadius: "borderRadius30",
        borderTopRightRadius: "borderRadius30",
        borderWidth: "borderWidth10",
        bottom: "-1px",
        display: "inline-block",
        overflow: "hidden",
        textAlign: "center",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      },
      vertical: {
        _focus_selected_after: { display: "none" },
        _last: { marginBottom: "space0" },
        _selected_after: {
          borderEndStartRadius: "borderRadius30",
          borderStartStartRadius: "borderRadius30",
          content: '""',
          height: "[80%]",
          insetInlineEnd: "-1px",
          position: "absolute",
          top: "10%",
          width: "[4px]",
        },
        display: "block",
        marginBottom: "space30",
      },
    },
    sizing: {
      fitted: { flex: "1 1 50%", minWidth: "[auto]" },
      full: { flex: "1 1 50%", minWidth: "[fit-content]" },
      natural: { minWidth: "[fit-content]" },
    },
    tone: {
      inverse: {
        _disabled: { color: "colorTextInverseWeakest" },
        _focusVisible: { boxShadow: "shadowFocusInverseInset" },
        _hover: { color: "colorTextInverse" },
        _selected: { color: "colorTextInverse" },
        _selected_focusVisible: { boxShadow: "shadowFocusInverseInset" },
        color: "colorTextInverseWeak",
      },
      normal: {
        _disabled: { color: "colorTextWeaker" },
        _focusVisible: { boxShadow: "shadowFocusInset" },
        _hover: { color: "colorTextPrimaryStrongest" },
        _selected: { color: "colorTextPrimary" },
        _selected_focusVisible: { boxShadow: "shadowFocusInset" },
        color: "colorTextWeak",
      },
    },
  },
});

const StyledTab = /* @__PURE__ */ styled(Box<typeof Part>, styles);

export function Tab(props: TabProps): JSX.Element;
// React Aria adds the item value to collection children. Keep it off the DOM.
export function Tab({
  children,
  className,
  download,
  element,
  href,
  hrefLang,
  id,
  isDisabled,
  onBlur,
  onClick,
  onFocus,
  onFocusChange,
  onHoverChange,
  onHoverEnd,
  onHoverStart,
  onPress,
  onPressChange,
  onPressEnd,
  onPressStart,
  onPressUp,
  ping,
  ref,
  referrerPolicy,
  rel,
  render,
  routerOptions,
  style,
  target,
  translate,
  value,
  ...props
}: TabProps & { value?: unknown }): JSX.Element {
  const { orientation = "horizontal", variant } = useContext(TabAppearance);
  const fitted = variant === "fitted" || variant === "inverse_fitted";
  const full = variant === "full_width" || variant === "inverse_full_width";

  if (id == null) {
    throw new Error(
      "Tab requires an id. Give the tab and panel the same id or supply keyed items.",
    );
  }

  return (
    <AriaTab
      {...{ value }}
      className={className}
      download={download}
      href={href}
      hrefLang={hrefLang}
      id={id}
      isDisabled={isDisabled}
      onBlur={onBlur}
      onClick={onClick}
      onFocus={onFocus}
      onFocusChange={onFocusChange}
      onHoverChange={onHoverChange}
      onHoverEnd={onHoverEnd}
      onHoverStart={onHoverStart}
      onPress={onPress}
      onPressChange={onPressChange}
      onPressEnd={onPressEnd}
      onPressStart={onPressStart}
      onPressUp={onPressUp}
      ping={ping}
      // SAFETY: React Aria declares a div ref for both elements. TabProps pairs href with an anchor ref.
      ref={ref as Ref<HTMLDivElement>}
      referrerPolicy={referrerPolicy}
      rel={rel}
      render={(dom, values) => (
        <StyledTab
          as={Part}
          axis={orientation}
          data-element={element ?? orientation.toUpperCase() + "_TAB"}
          {...translateProps(translate)}
          renderElement={(attributes) => {
            if ("href" in dom) {
              const link = mergeProps(attributes, dom);

              return render ? render(link, values) : <a {...link} />;
            }

            const tab = mergeProps(attributes, dom);

            return render ? render(tab, values) : <div {...tab} />;
          }}
          sizing={
            orientation === "vertical" ? undefined : fitted ? "fitted" : full ? "full" : "natural"
          }
          tone={variant?.startsWith("inverse") ? "inverse" : "normal"}
          {...props}
        />
      )}
      routerOptions={routerOptions}
      style={style}
      target={target}
    >
      {children}
    </AriaTab>
  );
}
