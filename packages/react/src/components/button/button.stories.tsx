import { Box, Button, Icon, Text } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import type { ReactNode } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Button" });

function Row({ children }: { children: ReactNode }) {
  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space50">
      {children}
    </Box>
  );
}

function InverseRow({ children }: { children: ReactNode }) {
  return (
    <Box
      alignItems="center"
      backgroundColor="colorBackgroundBodyInverse"
      display="flex"
      flexWrap="wrap"
      gap="space50"
      padding="space60"
    >
      {children}
    </Box>
  );
}

function Column({ children }: { children: ReactNode }) {
  return (
    <Box display="flex" flexDirection="column" gap="space60">
      {children}
    </Box>
  );
}

function AllVariants({ disabled, loading }: { disabled?: boolean; loading?: boolean }) {
  const state = { disabled, loading };

  return (
    <Column>
      <Row>
        <Button {...state}>Primary</Button>
        <Button {...state} variant="secondary">
          Secondary
        </Button>
        <Button {...state} variant="destructive">
          Destructive
        </Button>
        <Button {...state} variant="destructive_secondary">
          Destructive secondary
        </Button>
      </Row>
      <Row>
        <Button {...state} aria-label="Primary icon" variant="primary_icon">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button {...state} aria-label="Secondary icon" variant="secondary_icon">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button {...state} aria-label="Destructive icon" variant="destructive_icon">
          <Icon decorative icon={IconPlus} />
        </Button>
      </Row>
      <Row>
        <Button {...state} variant="link">
          Link
        </Button>
        <Button {...state} variant="destructive_link">
          Destructive link
        </Button>
        <Button {...state} variant="reset">
          Reset
        </Button>
      </Row>
      <InverseRow>
        <Button {...state} variant="inverse">
          Inverse
        </Button>
        <Button {...state} variant="inverse_link">
          Inverse link
        </Button>
      </InverseRow>
    </Column>
  );
}

export const Variants = meta.story({ render: () => <AllVariants /> });

export const Disabled = meta.story({ render: () => <AllVariants disabled /> });

export const Loading = meta.story({ render: () => <AllVariants loading /> });

export const Sizes = meta.story({
  render: () => (
    <Column>
      <Row>
        <Button size="default">Default</Button>
        <Button size="small">Small</Button>
        <Button size="rounded_small">Rounded small</Button>
        <Button size="reset" variant="link">
          Reset
        </Button>
      </Row>
      <Row>
        <Button aria-label="Icon" size="icon" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button aria-label="Small icon" size="icon_small" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button aria-label="Circle" size="circle" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button aria-label="Small circle" size="circle_small" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
      </Row>
    </Column>
  ),
});

export const LoadingSizes = meta.story({
  render: () => (
    <Column>
      <Row>
        <Button loading size="default">
          Default
        </Button>
        <Button loading size="small">
          Small
        </Button>
        <Button loading size="rounded_small">
          Rounded small
        </Button>
        <Button loading size="reset" variant="link">
          Reset
        </Button>
      </Row>
      <Row>
        <Button aria-label="Icon" loading size="icon" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button aria-label="Small icon" loading size="icon_small" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button aria-label="Circle" loading size="circle" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button aria-label="Small circle" loading size="circle_small" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
      </Row>
    </Column>
  ),
});

export const FullWidth = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space40" maxWidth="size40">
      <Button fullWidth>Create account</Button>
      <Button fullWidth variant="secondary">
        Sign in
      </Button>
      <Button as="a" fullWidth href="#help" variant="secondary">
        Get help
      </Button>
    </Box>
  ),
});

export const WithIcons = meta.story({
  render: () => (
    <Row>
      <Button>
        <Icon decorative icon={IconPlus} /> Add person
      </Button>
      <Button size="small" variant="secondary">
        Add person <Icon decorative icon={IconPlus} />
      </Button>
      <Button variant="link">
        <Icon decorative icon={IconPlus} /> Add person
      </Button>
    </Row>
  ),
});

export const Links = meta.story({
  render: () => (
    <Column>
      <Row>
        <Button as="a" href="#start">
          Get started
        </Button>
        <Button as="a" href="#plans" variant="secondary">
          Compare plans
        </Button>
        <Button as="a" href="#terms" variant="reset">
          Read the terms
        </Button>
      </Row>
      <Row>
        <Button as="a" href="https://example.com" i18nExternalLinkLabel="(opens in a new tab)">
          Status
        </Button>
        <Button
          as="a"
          href="https://example.com"
          i18nExternalLinkLabel="(opens in a new tab)"
          size="small"
          variant="secondary"
        >
          Community
        </Button>
        <Button aria-label="Add a plan" as="a" href="#add" variant="secondary">
          <Icon decorative icon={IconPlus} />
        </Button>
      </Row>
      <InverseRow>
        <Button as="a" href="#start" variant="inverse">
          Get started
        </Button>
        <Button
          as="a"
          href="https://example.com"
          i18nExternalLinkLabel="(opens in a new tab)"
          variant="inverse"
        >
          Status
        </Button>
      </InverseRow>
    </Column>
  ),
});

export const Composition = meta.story({
  render: () => (
    <Column>
      <Button
        _hover={{ backgroundColor: "colorBackgroundPrimaryWeakest" }}
        borderRadius="borderRadius30"
        boxShadow="shadowBorderWeak"
        fullWidth
        maxWidth="size40"
        padding="space50"
        textAlign="left"
        variant="reset"
      >
        <Box as="span" display="flex" flexDirection="column" gap="space20">
          <Text as="span" fontWeight="fontWeightSemibold">
            Team plan
          </Text>
          <Text as="span" color="colorTextWeak">
            Ten people and shared projects
          </Text>
        </Box>
      </Button>
      <Row>
        <Button borderRadius="borderRadiusPill" paddingX="space70">
          Choose plan
        </Button>
      </Row>
    </Column>
  ),
});
