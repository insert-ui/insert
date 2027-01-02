import {
  Box,
  Icon,
  SidebarNavigation,
  SidebarNavigationItem,
  type SidebarNavigationItemProps,
  Text,
} from "@insert-ui/react";
import { createLink } from "@tanstack/react-router";
import IconBox from "@tabler/icons-react/icons/IconBox";
import IconComponents from "@tabler/icons-react/icons/IconComponents";
import IconPalette from "@tabler/icons-react/icons/IconPalette";
import IconTypography from "@tabler/icons-react/icons/IconTypography";
import { useGuides } from "../pages.ts";

function NavAnchor(props: SidebarNavigationItemProps) {
  const isCurrent = props["aria-current"] === "page";

  return (
    <SidebarNavigationItem
      _active={{ backgroundColor: "colorBackgroundPrimaryWeakest", color: "colorTextLinkStrong" }}
      _focusVisible={{ boxShadow: "shadowFocus", color: "colorTextLink" }}
      _hover={{ backgroundColor: "colorBackgroundPrimaryWeakest", color: "colorTextLink" }}
      backgroundColor={isCurrent ? "colorBackgroundPrimaryWeakest" : "colorBackgroundBody"}
      color={isCurrent ? "colorTextLink" : "colorTextWeak"}
      padding="space40"
      selected={isCurrent}
      {...props}
    />
  );
}

const NavLink = createLink(NavAnchor);

export function SiteNav() {
  const guides = useGuides();

  return (
    <Box
      borderBottomWidth={["borderWidth10", null, "borderWidth0"]}
      borderColor="colorBorderWeaker"
      borderLeftWidth="borderWidth0"
      borderRightWidth={["borderWidth0", null, "borderWidth10"]}
      borderStyle="solid"
      borderTopWidth="borderWidth0"
    >
      <Box
        display="grid"
        gridTemplateRows={["40dvh", null, "calc(100dvh - 4rem)"]}
        position="sticky"
        top="0"
      >
        <SidebarNavigation
          _focusVisible={{ boxShadow: "shadowFocus" }}
          aria-label="Documentation"
          id="components"
          overscrollBehavior="contain"
          paddingX={["space30", null, "space50"]}
          paddingY={["space30", null, "space100"]}
        >
          <Text
            display={["none", null, "block"]}
            fontSize="fontSize40"
            fontWeight="fontWeightBold"
            id="site-nav"
            lineHeight="lineHeight40"
            marginBottom="space50"
            paddingX="space50"
          >
            Documentation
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
            <li>
              <NavLink icon={<Icon decorative icon={IconPalette} />} to="/tokens">
                Tokens
              </NavLink>
            </li>
            {guides.map(({ slug, title }) => {
              const icon =
                slug === "box" ? IconBox : slug === "text" ? IconTypography : IconComponents;

              return (
                <li key={slug}>
                  <NavLink icon={<Icon decorative icon={icon} />} params={{ slug }} to="/$slug">
                    {title}
                  </NavLink>
                </li>
              );
            })}
          </Box>
        </SidebarNavigation>
      </Box>
    </Box>
  );
}
