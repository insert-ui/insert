import { Box, Icon, Text } from "@insert-ui/react";
import IconArrowRight from "@tabler/icons-react/icons/IconArrowRight";
import type { ReactNode } from "react";
import { useGuides } from "../pages.ts";
import { PlainAnchor, TextLink } from "./links.tsx";

export interface Section {
  id: string;
  label: ReactNode;
}

export function DocsPage({
  children,
  sections,
  slug,
}: {
  children: ReactNode;
  sections: Array<Section>;
  slug?: string;
}) {
  const guides = useGuides();
  const nextPage = guides[guides.findIndex((guide) => guide.slug === slug) + 1];

  return (
    <Box
      as="main"
      display="grid"
      gridTemplateColumns={["minmax(0, 1fr)", null, null, "minmax(0, 1fr) 17.5rem"]}
      id="main"
      outline="none"
      tabIndex={-1}
    >
      <Box
        display="flex"
        flexDirection="column"
        gap="space50"
        maxWidth="size100"
        paddingX={["space50", "space70", "space110"]}
        paddingY={["space70", null, "space100"]}
      >
        {children}
        {nextPage && (
          <Box marginTop="space70">
            <TextLink params={{ slug: nextPage.slug }} to="/$slug">
              Next: {nextPage.title} <Icon decorative icon={IconArrowRight} size="sizeIcon10" />
            </TextLink>
          </Box>
        )}
      </Box>
      <Box
        aria-labelledby="page-sections"
        as="nav"
        borderLeftColor="colorBorderWeaker"
        borderLeftStyle="solid"
        borderLeftWidth="borderWidth10"
        display={["none", null, null, "block"]}
        paddingX="space80"
        paddingY="space100"
      >
        <Box position="sticky" top="2.25rem">
          <Text
            fontSize="fontSize40"
            fontWeight="fontWeightBold"
            id="page-sections"
            lineHeight="lineHeight40"
            marginBottom="space50"
          >
            On this page
          </Text>
          <Box
            as="ul"
            display="grid"
            gap="space40"
            listStyleType="none"
            margin="space0"
            padding="space0"
          >
            {sections.map(({ id, label }) => (
              <li key={id}>
                <PlainAnchor href={`#${id}`}>{label}</PlainAnchor>
              </li>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
