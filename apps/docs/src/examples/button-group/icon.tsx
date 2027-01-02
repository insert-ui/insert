import { Box, Button, ButtonGroup, Icon, Tooltip, TooltipTrigger } from "@insert-ui/react";
import IconBold from "@tabler/icons-react/icons/IconBold";
import IconItalic from "@tabler/icons-react/icons/IconItalic";
import IconUnderline from "@tabler/icons-react/icons/IconUnderline";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

const formats = [
  { icon: IconBold, label: "Bold" },
  { icon: IconItalic, label: "Italic" },
  { icon: IconUnderline, label: "Underline" },
];

function FormatButton({ icon, label }: (typeof formats)[number]) {
  const [pressed, setPressed] = useState(false);

  return (
    <TooltipTrigger>
      <Button
        aria-label={label}
        aria-pressed={pressed}
        backgroundColor={pressed ? "colorBackgroundPrimaryWeakest" : "colorBackgroundWeakest"}
        borderColor={pressed ? "colorBorderPrimary" : "colorBorderWeaker"}
        borderStyle={pressed ? "double" : "solid"}
        borderWidth="borderWidth30"
        onPress={() => setPressed(!pressed)}
        size="icon"
        variant="secondary_icon"
      >
        <Icon decorative icon={icon} />
      </Button>
      <Tooltip>{label}</Tooltip>
    </TooltipTrigger>
  );
}

export default function Formatting() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ButtonGroup aria-label="Text formatting" attached>
          {formats.map((format) => (
            <FormatButton key={format.label} {...format} />
          ))}
        </ButtonGroup>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
