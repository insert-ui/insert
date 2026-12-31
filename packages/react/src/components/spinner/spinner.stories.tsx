import { Box, Button, Spinner, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Spinner" });

export const Loading = meta.story({
  render: () => (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space60">
      <Spinner title="Loading messages" />
      <Text alignItems="center" display="flex" gap="space20">
        <Spinner decorative delay={0} /> Saving changes
      </Text>
      <Spinner delay={1000} size="sizeIcon80" title="Loading report" />
      <Button loading>Publish</Button>
    </Box>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
      <Spinner size="sizeIcon05" title="Loading at size 05" />
      <Spinner size="sizeIcon10" title="Loading at size 10" />
      <Spinner size="sizeIcon20" title="Loading at size 20" />
      <Spinner size="sizeIcon30" title="Loading at size 30" />
      <Spinner size="sizeIcon40" title="Loading at size 40" />
      <Spinner size="sizeIcon50" title="Loading at size 50" />
      <Spinner size="sizeIcon60" title="Loading at size 60" />
      <Spinner size="sizeIcon70" title="Loading at size 70" />
      <Spinner size="sizeIcon80" title="Loading at size 80" />
      <Spinner size="sizeIcon90" title="Loading at size 90" />
      <Spinner size="sizeIcon100" title="Loading at size 100" />
      <Spinner size="sizeIcon110" title="Loading at size 110" />
    </Box>
  ),
});

export const Customization = meta.story({
  render: () => (
    <Box display="flex" gap="space50">
      <Spinner color="colorTextIconSuccess" title="Updating balance" />
      <Spinner
        alignSelf="flex-start"
        backgroundColor="colorBackgroundBrand"
        color="colorTextInverse"
        padding="space20"
        size="sizeIcon80"
        title="Updating profile"
      />
      <Spinner
        alignSelf="flex-end"
        as="i"
        color="colorTextNew"
        display="inline-flex"
        size={["sizeIcon30", null, "sizeIcon60"]}
        title="Loading offers"
      />
    </Box>
  ),
});

export const Colors = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column">
      <Box
        backgroundColor="colorBackgroundBody"
        display="flex"
        flexWrap="wrap"
        gap="space60"
        padding="space60"
      >
        <Spinner color="colorText" size="sizeIcon60" title="colorText" />
        <Spinner
          color="colorTextBrandHighlight"
          size="sizeIcon60"
          title="colorTextBrandHighlight"
        />
        <Spinner color="colorTextDecorative10" size="sizeIcon60" title="colorTextDecorative10" />
        <Spinner color="colorTextDecorative20" size="sizeIcon60" title="colorTextDecorative20" />
        <Spinner color="colorTextDecorative30" size="sizeIcon60" title="colorTextDecorative30" />
        <Spinner color="colorTextDecorative40" size="sizeIcon60" title="colorTextDecorative40" />
        <Spinner color="colorTextDestructive" size="sizeIcon60" title="colorTextDestructive" />
        <Spinner
          color="colorTextDestructiveStrong"
          size="sizeIcon60"
          title="colorTextDestructiveStrong"
        />
        <Spinner
          color="colorTextDestructiveStronger"
          size="sizeIcon60"
          title="colorTextDestructiveStronger"
        />
        <Spinner
          color="colorTextDestructiveStrongest"
          size="sizeIcon60"
          title="colorTextDestructiveStrongest"
        />
        <Spinner color="colorTextError" size="sizeIcon60" title="colorTextError" />
        <Spinner color="colorTextErrorStrong" size="sizeIcon60" title="colorTextErrorStrong" />
        <Spinner color="colorTextErrorStronger" size="sizeIcon60" title="colorTextErrorStronger" />
        <Spinner
          color="colorTextErrorStrongest"
          size="sizeIcon60"
          title="colorTextErrorStrongest"
        />
        <Spinner color="colorTextIcon" size="sizeIcon60" title="colorTextIcon" />
        <Spinner color="colorTextIconAvailable" size="sizeIcon60" title="colorTextIconAvailable" />
        <Spinner
          color="colorTextIconBrandHighlight"
          size="sizeIcon60"
          title="colorTextIconBrandHighlight"
        />
        <Spinner color="colorTextIconError" size="sizeIcon60" title="colorTextIconError" />
        <Spinner color="colorTextIconNeutral" size="sizeIcon60" title="colorTextIconNeutral" />
        <Spinner color="colorTextIconNew" size="sizeIcon60" title="colorTextIconNew" />
        <Spinner color="colorTextIconOffline" size="sizeIcon60" title="colorTextIconOffline" />
        <Spinner color="colorTextIconSuccess" size="sizeIcon60" title="colorTextIconSuccess" />
        <Spinner
          color="colorTextIconUnavailable"
          size="sizeIcon60"
          title="colorTextIconUnavailable"
        />
        <Spinner color="colorTextLink" size="sizeIcon60" title="colorTextLink" />
        <Spinner
          color="colorTextLinkDestructive"
          size="sizeIcon60"
          title="colorTextLinkDestructive"
        />
        <Spinner
          color="colorTextLinkDestructiveStrong"
          size="sizeIcon60"
          title="colorTextLinkDestructiveStrong"
        />
        <Spinner
          color="colorTextLinkDestructiveStronger"
          size="sizeIcon60"
          title="colorTextLinkDestructiveStronger"
        />
        <Spinner
          color="colorTextLinkDestructiveStrongest"
          size="sizeIcon60"
          title="colorTextLinkDestructiveStrongest"
        />
        <Spinner color="colorTextLinkStrong" size="sizeIcon60" title="colorTextLinkStrong" />
        <Spinner color="colorTextLinkStronger" size="sizeIcon60" title="colorTextLinkStronger" />
        <Spinner color="colorTextLinkStrongest" size="sizeIcon60" title="colorTextLinkStrongest" />
        <Spinner color="colorTextNeutral" size="sizeIcon60" title="colorTextNeutral" />
        <Spinner color="colorTextNew" size="sizeIcon60" title="colorTextNew" />
        <Spinner color="colorTextPrimary" size="sizeIcon60" title="colorTextPrimary" />
        <Spinner color="colorTextPrimaryStrong" size="sizeIcon60" title="colorTextPrimaryStrong" />
        <Spinner
          color="colorTextPrimaryStronger"
          size="sizeIcon60"
          title="colorTextPrimaryStronger"
        />
        <Spinner
          color="colorTextPrimaryStrongest"
          size="sizeIcon60"
          title="colorTextPrimaryStrongest"
        />
        <Spinner color="colorTextSuccess" size="sizeIcon60" title="colorTextSuccess" />
        <Spinner color="colorTextUser" size="sizeIcon60" title="colorTextUser" />
        <Spinner color="colorTextWarning" size="sizeIcon60" title="colorTextWarning" />
        <Spinner color="colorTextWarningStrong" size="sizeIcon60" title="colorTextWarningStrong" />
        <Spinner color="colorTextWeak" size="sizeIcon60" title="colorTextWeak" />
      </Box>
      <Box
        backgroundColor="colorBackgroundInverseStrongest"
        display="flex"
        flexWrap="wrap"
        gap="space60"
        padding="space60"
      >
        <Spinner color="colorTextBrand" size="sizeIcon60" title="colorTextBrand" />
      </Box>
      <Box
        backgroundColor="colorBackgroundPrimaryStrongest"
        display="flex"
        flexWrap="wrap"
        gap="space60"
        padding="space60"
      >
        <Spinner
          color="colorTextDestructiveWeak"
          size="sizeIcon60"
          title="colorTextDestructiveWeak"
        />
        <Spinner
          color="colorTextLinkDestructiveWeak"
          size="sizeIcon60"
          title="colorTextLinkDestructiveWeak"
        />
        <Spinner color="colorTextLinkWeak" size="sizeIcon60" title="colorTextLinkWeak" />
        <Spinner color="colorTextPrimaryWeak" size="sizeIcon60" title="colorTextPrimaryWeak" />
        <Spinner color="colorTextWeaker" size="sizeIcon60" title="colorTextWeaker" />
        <Spinner color="colorTextWeakest" size="sizeIcon60" title="colorTextWeakest" />
      </Box>
      <Box
        backgroundColor="colorBackgroundBodyInverse"
        display="flex"
        flexWrap="wrap"
        gap="space60"
        padding="space60"
      >
        <Spinner color="colorTextErrorWeak" size="sizeIcon60" title="colorTextErrorWeak" />
        <Spinner color="colorTextIconBusy" size="sizeIcon60" title="colorTextIconBusy" />
        <Spinner
          color="colorTextIconNotification"
          size="sizeIcon60"
          title="colorTextIconNotification"
        />
        <Spinner color="colorTextIconWarning" size="sizeIcon60" title="colorTextIconWarning" />
      </Box>
    </Box>
  ),
});

export const InverseColors = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column">
      <Box
        backgroundColor="colorBackgroundBodyInverse"
        display="flex"
        flexWrap="wrap"
        gap="space60"
        padding="space60"
      >
        <Spinner color="colorTextBrandInverse" size="sizeIcon60" title="colorTextBrandInverse" />
        <Spinner
          color="colorTextIconBrandInverse"
          size="sizeIcon60"
          title="colorTextIconBrandInverse"
        />
        <Spinner color="colorTextIconInverse" size="sizeIcon60" title="colorTextIconInverse" />
        <Spinner color="colorTextInverse" size="sizeIcon60" title="colorTextInverse" />
        <Spinner color="colorTextInverseNew" size="sizeIcon60" title="colorTextInverseNew" />
        <Spinner color="colorTextInverseWeak" size="sizeIcon60" title="colorTextInverseWeak" />
        <Spinner color="colorTextInverseWeaker" size="sizeIcon60" title="colorTextInverseWeaker" />
      </Box>
      <Box
        backgroundColor="colorBackgroundInverseStrongest"
        display="flex"
        flexWrap="wrap"
        gap="space60"
        padding="space60"
      >
        <Spinner
          color="colorTextInverseWeakest"
          size="sizeIcon60"
          title="colorTextInverseWeakest"
        />
      </Box>
    </Box>
  ),
});
