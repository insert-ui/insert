import {
  Box,
  Button,
  CornerOrnament,
  CornerOrnamentBase,
  CornerOrnamentContainer,
  Icon,
  ScreenReaderOnly,
  Stack,
} from "@insert-ui/react";
import IconBell from "@tabler/icons-react/icons/IconBell";
import IconCircleFilled from "@tabler/icons-react/icons/IconCircleFilled";
import IconPhoneIncoming from "@tabler/icons-react/icons/IconPhoneIncoming";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Corner Ornament" });

const sizes = [
  ["sizeIcon20", "sizeIcon05", "sizeIcon10"],
  ["sizeIcon30", "sizeIcon05", "sizeIcon10"],
  ["sizeIcon40", "sizeIcon10", "sizeIcon10"],
  ["sizeIcon50", "sizeIcon10", "sizeIcon10"],
  ["sizeIcon60", "sizeIcon10", "sizeIcon10"],
  ["sizeIcon70", "sizeIcon30", "sizeIcon10"],
  ["sizeIcon80", "sizeIcon40", "sizeIcon30"],
  ["sizeIcon90", "sizeIcon40", "sizeIcon30"],
  ["sizeIcon100", "sizeIcon50", "sizeIcon60"],
  ["sizeIcon110", "sizeIcon70", "sizeIcon70"],
] as const;

function Sizes({ type }: { type: "avatar" | "badge" | "icon" | "notification" }) {
  return (
    <Stack gap="space90" orientation="vertical">
      {(["ltr", "rtl"] as const).map((dir) => (
        <Stack dir={dir} gap="space90" key={dir} orientation="vertical">
          {(["top_end", "bottom_end"] as const).map((position) => (
            <Stack gap="space90" key={position} orientation="horizontal">
              {sizes.map(([size, icon, avatar]) => {
                const base = (
                  <CornerOrnamentBase>
                    <Icon icon={IconBell} size={size} title="Notifications" />
                  </CornerOrnamentBase>
                );

                if (type === "badge") {
                  if (size === "sizeIcon20" || size === "sizeIcon30" || size === "sizeIcon40") {
                    return null;
                  }

                  return (
                    <CornerOrnamentContainer
                      cornerOrnamentType="badge"
                      key={size}
                      position={position}
                      size={size}
                    >
                      {base}
                      <CornerOrnament>
                        <ScreenReaderOnly>Unread</ScreenReaderOnly>
                        <Box
                          as="span"
                          backgroundColor="colorBackgroundNotification"
                          borderRadius="borderRadiusPill"
                          color="colorTextInverse"
                          fontSize={
                            size === "sizeIcon100" || size === "sizeIcon110"
                              ? "fontSize30"
                              : "fontSize20"
                          }
                          lineHeight={
                            size === "sizeIcon100" || size === "sizeIcon110"
                              ? "lineHeight30"
                              : "lineHeight20"
                          }
                          paddingInline="space20"
                        >
                          10
                        </Box>
                      </CornerOrnament>
                    </CornerOrnamentContainer>
                  );
                }

                return (
                  <CornerOrnamentContainer
                    cornerOrnamentType={type === "avatar" ? "avatar" : "icon"}
                    key={size}
                    position={position}
                    size={size}
                  >
                    {base}
                    <CornerOrnament>
                      {type === "avatar" ? (
                        <Box
                          alt="Insert"
                          as="img"
                          borderRadius="borderRadiusCircle"
                          size={avatar}
                          src={new URL("../../../../../assets/icon.svg", import.meta.url).href}
                        />
                      ) : type === "notification" ? (
                        <Icon
                          color="colorTextIconNotification"
                          icon={IconCircleFilled}
                          size={icon}
                          title="Unread"
                        />
                      ) : (
                        <Icon icon={IconPhoneIncoming} size={icon} title="Incoming call" />
                      )}
                    </CornerOrnament>
                  </CornerOrnamentContainer>
                );
              })}
            </Stack>
          ))}
        </Stack>
      ))}
    </Stack>
  );
}

export const SupportedBadge = meta.story({ render: () => <Sizes type="badge" /> });

export const SupportedIcon = meta.story({ render: () => <Sizes type="icon" /> });

export const SupportedAvatar = meta.story({ render: () => <Sizes type="avatar" /> });

export const SupportedNotificationOrnamentIcon = meta.story({
  render: () => <Sizes type="notification" />,
});

function Notifications() {
  const [read, setRead] = useState(false);

  const button = (
    <Button
      aria-label={read ? "Notifications" : "Unread notifications"}
      height="sizeIcon80"
      onPress={() => setRead(!read)}
      size="icon"
      variant="secondary_icon"
      width="sizeIcon80"
    >
      <Icon decorative icon={IconBell} />
    </Button>
  );

  return (
    <CornerOrnamentContainer cornerOrnamentType="icon" size="sizeIcon80">
      <CornerOrnamentBase maskImage={read ? "none" : undefined}>{button}</CornerOrnamentBase>
      <CornerOrnament hidden={read}>
        <Icon
          color="colorTextIconNotification"
          decorative
          icon={IconCircleFilled}
          size="sizeIcon40"
        />
      </CornerOrnament>
    </CornerOrnamentContainer>
  );
}

export const Default = meta.story({ render: () => <Notifications /> });

export const Customization = meta.story({
  render: () => (
    <CornerOrnamentContainer color="colorTextLink" cornerOrnamentType="icon" size="sizeIcon80">
      <CornerOrnamentBase
        backgroundColor="colorBackgroundWeak"
        borderRadius="borderRadiusCircle"
        padding="space20"
      >
        <Icon icon={IconBell} size="sizeIcon70" title="Notifications" />
      </CornerOrnamentBase>
      <CornerOrnament color="colorTextIconSuccess">
        <Icon icon={IconPhoneIncoming} size="sizeIcon40" title="Incoming call" />
      </CornerOrnament>
    </CornerOrnamentContainer>
  ),
});
