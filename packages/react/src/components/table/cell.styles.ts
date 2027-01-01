import { cva } from "../../../styled-system/css/index.js";

export const cellStyles = /* @__PURE__ */ cva({
  base: {
    "@layer table": {
      ":where(tfoot > tr) > &": {
        borderTopWidth: "borderWidth10",
        fontWeight: "fontWeightSemibold",
        paddingBlock: "space40",
      },
      ":where(thead > tr, tbody > tr:not(:last-of-type)) > &": {
        borderBottomWidth: "borderWidth10",
      },
      borderWidth: "borderWidth0",
    },
    borderColor: { base: "colorBorderWeaker" },
    borderStyle: { base: "solid" },
    fontSize: { base: "fontSize30" },
    lineHeight: { base: "lineHeight30" },
    overflowWrap: { base: "break-word" },
    paddingInline: { base: "space50" },
    position: { base: "relative" },
    textAlign: { base: "left" },
    verticalAlign: { base: "inherit" },
  },
  variants: {
    kind: {
      data: { "@layer table": { paddingBlock: "space50" } },
      header: { fontWeight: { base: "fontWeightSemibold" }, paddingBlock: { base: "space40" } },
    },
  },
});
