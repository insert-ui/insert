import { Badge, BadgeVariants, Box, Icon } from "@insert-ui/react";
import IconCircleCheck from "@tabler/icons-react/icons/IconCircleCheck";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Badge" });

function Gallery({ small = false }: { small?: boolean }) {
  return (
    <Box display="flex" flexWrap="wrap" gap="space40">
      {BadgeVariants.map((variant) => (
        <Badge as="span" key={variant} size={small ? "small" : "default"} variant={variant}>
          {variant.endsWith("_counter") ? 100 : variant}
        </Badge>
      ))}
    </Box>
  );
}

export const Default = meta.story({ render: () => <Gallery /> });

export const Small = meta.story({ render: () => <Gallery small /> });

export const Links = meta.story({
  render: () => (
    <Box display="flex" flexWrap="wrap" gap="space40">
      {BadgeVariants.map((variant) => (
        <Badge as="a" href={"#" + variant} key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </Box>
  ),
});

function Actions() {
  const [selected, setSelected] = useState("");

  return (
    <Box display="flex" flexWrap="wrap" gap="space40">
      {BadgeVariants.map((variant) => (
        <Badge as="button" key={variant} onClick={() => setSelected(variant)} variant={variant}>
          {variant}
        </Badge>
      ))}
      <output>{selected}</output>
    </Box>
  );
}

export const Buttons = meta.story({ render: () => <Actions /> });

export const Translated = meta.story({
  render: () => (
    <Box display="flex" gap="space40" lang="es">
      <Badge as="span" variant="success">
        <Icon decorative icon={IconCircleCheck} />
        Enviado
      </Badge>
      <Badge as="button" disabled onClick={() => {}} variant="new">
        Nuevo
      </Badge>
      <Badge
        _hover={{ textDecoration: "underline" }}
        as="a"
        href="#ayuda"
        paddingX={{ base: "space40", md: "space60" }}
        variant="neutral"
      >
        Ayuda
      </Badge>
    </Box>
  ),
});
