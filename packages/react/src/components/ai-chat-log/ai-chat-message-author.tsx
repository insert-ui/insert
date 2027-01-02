"use client";

import { type JSX, useContext } from "react";
import { Box } from "../box/index.ts";
import { type Part, Message, LogSize } from "./context.ts";
import { Avatar, type AvatarProps } from "../avatar/index.ts";
import IconRobotFace from "@tabler/icons-react/icons/IconRobotFace";
import { styled } from "../../../styled-system/jsx/index.js";
import { cva } from "../../../styled-system/css/index.js";

const rootStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    color: "colorTextWeak",
    columnGap: "space40",
    display: "flex",
    fontWeight: "fontWeightSemibold",
  },
  variants: { large: { false: { fontSize: "fontSize20" }, true: { fontSize: "fontSize30" } } },
});

const Root = /* @__PURE__ */ styled(Box<"div">, rootStyles);

export type AIChatMessageAuthorProps = Omit<Part, "children"> & {
  avatarIcon?: AvatarProps["icon"];
  avatarName?: string;
  avatarSrc?: string;
  children: string;
};

export function AIChatMessageAuthor({
  avatarIcon,
  avatarName,
  avatarSrc,
  children,
  element = "AI_CHAT_MESSAGE_AUTHOR",
  ...props
}: AIChatMessageAuthorProps): JSX.Element {
  const bot = useContext(Message).variant === "bot";
  const large = useContext(LogSize) === "fullScreen";

  return (
    <Root {...props} data-paste-element={element} large={large} role="group">
      <Avatar
        aria-hidden="true"
        color={bot ? "decorative20" : "decorative30"}
        element={element + (bot ? "_BOT_AVATAR" : "_USER_AVATAR")}
        icon={bot ? IconRobotFace : avatarIcon}
        name={bot ? children : avatarName || children}
        size="sizeIcon30"
        src={bot ? undefined : avatarSrc}
      />
      {children}
    </Root>
  );
}
