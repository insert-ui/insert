/// <reference types="vite/client" />
import { Box, Text } from "@insert-ui/react";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import iconUrl from "../../../../assets/icon.svg";
import { TextAnchor, TextLink } from "../components/links.tsx";
import { SiteHeader } from "../components/site-header.tsx";
import { SiteNav } from "../components/site-nav.tsx";
import { ExampleThemeContext, type ThemeName } from "../example-theme.ts";
import { listGuides } from "../pages.ts";
import "../styles.css";

export const Route = createRootRoute({
  component: RootLayout,
  head: () => ({
    links: [{ href: iconUrl, rel: "icon", type: "image/svg+xml" }],
    meta: [{ title: "Insert docs" }],
  }),
  loader: () => listGuides(),
  notFoundComponent: NotFound,
  shellComponent: Document,
  staleTime: Infinity,
});

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <HeadContent />
      </head>
      <Box
        as="body"
        backgroundColor="colorBackgroundBody"
        color="colorText"
        colorScheme="colorScheme"
        data-panda-theme="docs"
        fontFamily="fontFamilyText"
        margin="space0"
      >
        {children}
        <Scripts />
      </Box>
    </html>
  );
}

function RootLayout() {
  const [theme, selectTheme] = useState<ThemeName>("light");
  const exampleTheme = useMemo(() => ({ selectTheme, theme }), [theme]);

  return (
    <ExampleThemeContext value={exampleTheme}>
      <Box
        _focusWithin={{ transform: "none" }}
        left="0"
        position="absolute"
        top="0"
        transform="translateY(-200%)"
        zIndex="zIndex10"
      >
        <Box backgroundColor="colorBackgroundBody" padding="space40">
          <TextAnchor href="#main">Skip to content</TextAnchor>
        </Box>
      </Box>
      <SiteHeader iconUrl={iconUrl} />
      <Box
        display="grid"
        gridTemplateColumns={["minmax(0, 1fr)", null, "16rem minmax(0, 81.5rem)"]}
        gridTemplateRows={["auto auto", null, "minmax(calc(100vh - 4rem), auto)"]}
        justifyContent="center"
      >
        <SiteNav />
        <Outlet />
      </Box>
    </ExampleThemeContext>
  );
}

function NotFound() {
  return (
    <Box as="main" id="main" padding={["space50", "space90"]} tabIndex={-1}>
      <Text as="h1" fontSize="fontSize90" lineHeight="lineHeight90" marginBottom="space50">
        Page not found
      </Text>
      <TextLink to="/tokens">Go to Tokens</TextLink>
    </Box>
  );
}
