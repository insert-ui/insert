import { Box, Icon, Text } from "@insert-ui/react";
import IconArrowUpRight from "@tabler/icons-react/icons/IconArrowUpRight";
import IconBrandGithub from "@tabler/icons-react/icons/IconBrandGithub";
import { reactPackageUrl, repositoryUrl } from "../repository.ts";
import { PlainAnchor, PlainLink } from "./links.tsx";

export function SiteHeader({ iconUrl }: { iconUrl: string }) {
  return (
    <Box
      alignItems="center"
      as="header"
      borderBottomColor="colorBorderWeaker"
      borderBottomStyle="solid"
      borderBottomWidth="borderWidth10"
      display="flex"
      height="sizeSquare170"
      justifyContent="space-between"
      paddingX={["space50", null, "space80"]}
    >
      <Box alignItems="center" display="flex" gap="space50">
        <PlainLink aria-label="insert" to="/tokens">
          <img alt="" height={32} src={iconUrl} width={32} />
          <Text
            as="span"
            display={["none", "inline"]}
            fontSize="fontSize70"
            fontWeight="fontWeightBold"
            lineHeight="lineHeight70"
          >
            insert
          </Text>
        </PlainLink>
        <Box
          borderLeftColor="colorBorderWeak"
          borderLeftStyle="solid"
          borderLeftWidth="borderWidth10"
          color="colorTextWeak"
          display={["none", null, "block"]}
          paddingLeft="space50"
        >
          Docs
        </Box>
      </Box>
      <Box alignItems="center" display="flex" gap={["space40", null, "space60"]}>
        <PlainAnchor href={`${reactPackageUrl}/README.md#install`}>
          Install
          <Icon decorative icon={IconArrowUpRight} size="sizeIcon10" />
        </PlainAnchor>
        <PlainAnchor href="https://storybook.insert-ui.dev/">
          Storybook
          <Icon decorative icon={IconArrowUpRight} size="sizeIcon10" />
        </PlainAnchor>
        <PlainAnchor aria-label="Insert on GitHub" href={repositoryUrl}>
          <Icon decorative icon={IconBrandGithub} size="sizeIcon40" />
        </PlainAnchor>
      </Box>
    </Box>
  );
}
