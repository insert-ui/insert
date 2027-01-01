import { Avatar, AvatarGroup, Stack, type AvatarContentProps } from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";
import IconBuilding from "@tabler/icons-react/icons/IconBuilding";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Avatar" });

const sizes = [
  "sizeIcon05",
  "sizeIcon10",
  "sizeIcon20",
  "sizeIcon30",
  "sizeIcon40",
  "sizeIcon50",
  "sizeIcon60",
  "sizeIcon70",
  "sizeIcon80",
  "sizeIcon90",
  "sizeIcon100",
  "sizeIcon110",
] as const;

const portrait =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23c9e3ff' d='M0 0h40v40H0z'/%3E%3Ccircle cx='20' cy='14' r='9' fill='%23001f55'/%3E%3Ccircle cx='20' cy='42' r='16' fill='%23001f55'/%3E%3C/svg%3E";

const responsive: AvatarContentProps["size"] = ["sizeIcon10", "sizeIcon50", "sizeIcon110"];

export const Sizes = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      {(["user", "entity"] as const).map((variant) => (
        <Stack gap="space40" key={variant} orientation="horizontal">
          {sizes.map((size) => (
            <Avatar key={size} name="Simon Taggart" size={size} variant={variant} />
          ))}
        </Stack>
      ))}
      <Stack gap="space40" orientation="horizontal">
        {sizes.map((size) => (
          <Avatar key={size} name="Maria Ardovini" size={size} src={portrait} />
        ))}
      </Stack>
      <Stack gap="space40" orientation="horizontal">
        {sizes.map((size) => (
          <Avatar icon={IconBuilding} key={size} name="Business" size={size} variant="entity" />
        ))}
      </Stack>
    </Stack>
  ),
});

export const Colors = meta.story({
  render: () => (
    <Stack gap="space40" orientation="horizontal">
      <Avatar icon={IconUser} name="Merlyn Lund" />
      <Avatar color="decorative10" name="Maria Ardovini" />
      <Avatar color="decorative20" name="Imani Nakai" />
      <Avatar color="decorative30" name="Dakota Powers" />
      <Avatar color="decorative40" name="Tri O'Hara" />
    </Stack>
  ),
});

export const Groups = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      {(["user", "entity"] as const).map((variant) => (
        <Stack gap="space60" key={variant} orientation="horizontal">
          {sizes.map((size) => (
            <AvatarGroup key={size} size={size} variant={variant}>
              <Avatar name="Simon Taggart" size="sizeIcon110" variant="user" />
              <Avatar name="Maria Ardovini" src={portrait} />
              <Avatar icon={IconUser} name="Imani Nakai" />
            </AvatarGroup>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <Stack gap="space40" orientation="horizontal">
      <Avatar name="Simon Taggart" size={responsive} />
      <Avatar icon={IconUser} name="Maria Ardovini" size={responsive} src={portrait} />
      <Avatar icon={IconUser} name="Imani Nakai" size={responsive} />
    </Stack>
  ),
});

export const Customization = meta.story({
  render: () => (
    <Stack gap="space40" orientation="horizontal">
      <Avatar name="Breonna Taylor" size="sizeIcon40" />
      <Avatar
        borderRadius="borderRadius20"
        name="Maria Ardovini"
        size="sizeIcon50"
        src={portrait}
      />
      <Avatar
        backgroundColor="colorBackgroundDecorative20Weakest"
        icon={IconUser}
        name="Imani Nakai"
        size="sizeIcon60"
      />
    </Stack>
  ),
});
