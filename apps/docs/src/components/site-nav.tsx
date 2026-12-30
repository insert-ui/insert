import { Box, Text } from "@insert-ui/react";
import { createLink } from "@tanstack/react-router";
import { pages } from "../pages.ts";
import type { AnchorProps } from "./links.tsx";

function NavAnchor(props: AnchorProps) {
  const isCurrent = props["aria-current"] === "page";

  return (
    <Box
      _focusVisible={{ boxShadow: "shadowFocus" }}
      _hover={{ color: "colorTextLink" }}
      alignItems="center"
      as="a"
      backgroundColor={isCurrent ? "colorBackgroundPrimaryWeakest" : "colorBackgroundBody"}
      borderRadius="borderRadius30"
      color={isCurrent ? "colorTextLink" : "colorTextWeak"}
      display="flex"
      fontWeight={isCurrent ? "fontWeightSemibold" : "fontWeightNormal"}
      gap={["space30", null, "space50"]}
      outline="2px solid transparent"
      paddingX={["space40", null, "space50"]}
      paddingY="space40"
      textDecoration="none"
      {...props}
    />
  );
}

const NavLink = createLink(NavAnchor);

export function SiteNav() {
  return (
    <Box
      aria-labelledby="site-nav"
      as="nav"
      borderBottomWidth={["borderWidth10", null, "borderWidth0"]}
      borderColor="colorBorderWeaker"
      borderLeftWidth="borderWidth0"
      borderRightWidth={["borderWidth0", null, "borderWidth10"]}
      borderStyle="solid"
      borderTopWidth="borderWidth0"
      paddingX={["space30", null, "space50"]}
      paddingY={["space30", null, "space100"]}
    >
      <Box position="sticky" top="2.25rem">
        <Text
          display={["none", null, "block"]}
          fontSize="fontSize40"
          fontWeight="fontWeightBold"
          id="site-nav"
          lineHeight="lineHeight40"
          marginBottom="space50"
          paddingX="space50"
        >
          Foundations
        </Text>
        <Box
          as="ul"
          display="flex"
          flexDirection={["row", null, "column"]}
          flexWrap="wrap"
          gap="space20"
          listStyleType="none"
          margin="space0"
          padding="space0"
        >
          {pages.map(({ Icon, label, to }) => (
            <li key={to}>
              <NavLink to={to}>
                <Icon aria-hidden size={20} />
                {label}
              </NavLink>
            </li>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
