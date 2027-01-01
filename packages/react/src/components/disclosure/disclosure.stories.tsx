import {
  Box,
  Button,
  Disclosure,
  DisclosureContent,
  DisclosureHeading,
  type DisclosureVariants,
  Icon,
  MediaBody,
  MediaFigure,
  MediaObject,
  Stack,
  Truncate,
  useDisclosureState,
} from "@insert-ui/react";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Disclosure" });

function Examples({ variant }: { variant: DisclosureVariants }) {
  return (
    <Stack gap="space70" orientation="vertical">
      {(
        ["heading10", "heading20", "heading30", "heading40", "heading50", "heading60"] as const
      ).map((size, index) => (
        <Disclosure key={size} variant={variant} visible={index % 2 === 0}>
          <DisclosureHeading as="h2" variant={size}>
            Heading variant {size}
          </DisclosureHeading>
          <DisclosureContent>Content for {size}</DisclosureContent>
        </Disclosure>
      ))}
      <Disclosure variant={variant}>
        <DisclosureHeading as="h2" variant="heading20">
          Aenean eu <strong>leo</strong> quam. Pellentesque ornare sem lacinia quam.
          <br />
          Ut fermentum massa justo sit amet risus.
        </DisclosureHeading>
        <DisclosureContent>More information</DisclosureContent>
      </Disclosure>
    </Stack>
  );
}

export const Default = meta.story({ render: () => <Examples variant="default" /> });

export const Contained = meta.story({ render: () => <Examples variant="contained" /> });

export const Disabled = meta.story({
  render: () => (
    <Stack gap="space70" orientation="vertical">
      <Disclosure visible>
        <DisclosureHeading as="h2" disabled variant="heading10">
          Account details
        </DisclosureHeading>
        <DisclosureContent>Read only</DisclosureContent>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" disabled focusable variant="heading10">
          Billing details
        </DisclosureHeading>
        <DisclosureContent>Unavailable</DisclosureContent>
      </Disclosure>
    </Stack>
  ),
});

export const TruncatedHeader = meta.story({
  render: () => (
    <Box maxWidth="size40">
      <Disclosure variant="contained">
        <DisclosureHeading as="h3" variant="heading30">
          <Truncate title="This is a really long header with truncation">
            This is a really long header with truncation
          </Truncate>
        </DisclosureHeading>
        <DisclosureContent>More information</DisclosureContent>
      </Disclosure>
    </Box>
  ),
});

export const MediaObjectHeading = meta.story({
  render: () => (
    <Disclosure variant="contained">
      <DisclosureHeading as="h2" variant="heading30">
        <MediaObject verticalAlign="center">
          <MediaFigure spacing="space10">
            <Icon icon={IconPhone} size="sizeIcon40" title="Phone numbers" />
          </MediaFigure>
          <MediaBody display="flex" flexWrap="wrap" justifyContent="space-between">
            <span>Internet of Things</span>
            <span>$808</span>
          </MediaBody>
        </MediaObject>
      </DisclosureHeading>
      <DisclosureContent>It works!</DisclosureContent>
    </Disclosure>
  ),
});

function Delayed() {
  const state = useDisclosureState({ animated: 100 });
  const [waiting, setWaiting] = useState(false);

  function toggle() {
    setWaiting(true);
    setTimeout(() => {
      state.toggle();
      setWaiting(false);
    }, 500);
  }

  const label = state.visible ? "Hide with delay" : "Show with delay";

  return (
    <Disclosure state={{ ...state, toggle }} variant="contained">
      <DisclosureHeading as="h2" disabled={waiting} focusable variant="heading20">
        {waiting ? "Please wait..." : label}
      </DisclosureHeading>
      <DisclosureContent>Disclosure content</DisclosureContent>
    </Disclosure>
  );
}

export const StateHook = meta.story({ render: () => <Delayed /> });

function Custom() {
  const state = useDisclosureState({ baseId: "delivery", visible: true });

  return (
    <Disclosure padding="space30" state={state} variant="contained">
      <DisclosureHeading
        _hover={{ backgroundColor: "colorBackgroundWeakest" }}
        as="h2"
        padding={["space30", null, "space60"]}
        variant="heading30"
      >
        Delivery options
      </DisclosureHeading>
      <DisclosureContent display="flex" gap="space40" padding="space30">
        <Button onPress={state.hide}>Close</Button>
        <Button variant="secondary">Change address</Button>
      </DisclosureContent>
    </Disclosure>
  );
}

export const Customization = meta.story({ render: () => <Custom /> });
