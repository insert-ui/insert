import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderSettingProps = PartProps;

const Setting = /* @__PURE__ */ styled(Part, {
  base: {
    display: { base: "flex" },
    flexDirection: { base: "column" },
    marginBottom: { base: "space50" },
    rowGap: { base: "space130" },
  },
});

export function PageHeaderSetting({
  element = "PAGE_HEADER_SETTING",
  ...props
}: PageHeaderSettingProps): JSX.Element {
  return <Setting data-element={element} {...props} />;
}
