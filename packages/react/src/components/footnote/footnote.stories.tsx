import { Box, Footnote } from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({
  decorators: [
    function ThemedPortal(Story) {
      const container = useRef<HTMLDivElement>(null);

      return (
        <Box ref={container}>
          <UNSAFE_PortalProvider getContainer={() => container.current}>
            <Story />
          </UNSAFE_PortalProvider>
        </Box>
      );
    },
  ],
  title: "Footnote",
});

export const Default = meta.story({ render: () => <Footnote>12</Footnote> });

export const FootnoteWithTooltip = meta.story({
  render: () => <Footnote tooltipText="This is a footnote">12</Footnote>,
});

export const Customized = meta.story({
  render: () => (
    <Footnote color="colorTextSuccess" element="foo" fontWeight="fontWeightBold">
      This is a footnote.
    </Footnote>
  ),
});

export const Translation = meta.story({
  render: () => (
    <Box lang="de" maxWidth="size20">
      <Footnote tooltipText="Diese Informationen stammen aus der aktuellen Ausgabe des Geschäftsberichts.">
        Quellenverzeichnis der Jahresabschlussberichte
      </Footnote>
    </Box>
  ),
});
