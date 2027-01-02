import { cva } from "../../../styled-system/css/index.js";

export const rowStyles = /* @__PURE__ */ cva({
  base: {
    _active: { backgroundColor: "colorBackgroundInverseStronger", color: "colorTextInverse" },
    _focusVisible: { boxShadow: "shadowFocusInverseInset", color: "colorTextInverse" },
    _hover: { backgroundColor: "colorBackgroundInverseStrong", color: "colorTextInverse" },
    "&[data-disabled]": { cursor: "not-allowed", opacity: 0.6 },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "center",
    backgroundColor: "colorBackgroundInverse",
    borderRadius: "borderRadius20",
    borderStyle: "none",
    color: "colorTextInverseWeak",
    columnGap: "space30",
    cursor: "pointer",
    display: "flex",
    flexGrow: 1,
    fontFamily: "inherit",
    fontSize: "fontSize30",
    fontWeight: "fontWeightNormal",
    lineHeight: "lineHeight20",
    minWidth: "size0",
    outline: "2px solid transparent",
    overflowWrap: "anywhere",
    padding: "space30",
    textAlign: "start",
    textDecoration: "none",
  },
  variants: {
    current: {
      true: {
        backgroundColor: "colorBackgroundInverseStrong",
        color: "colorTextInverse",
        fontWeight: "fontWeightSemibold",
      },
    },
    indent: {
      compact: { justifyContent: "center", paddingX: "space0" },
      flat: {},
      hierarchical: { paddingLeft: "space80" },
      nested: { fontSize: "fontSize20", paddingY: "space20" },
    },
  },
});
