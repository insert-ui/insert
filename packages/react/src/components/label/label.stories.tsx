import { Box, Label, RequiredDot, Stack, Text, type LabelVariants } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Label" });

function Fields({
  disabled,
  variant = "default",
}: {
  disabled?: boolean;
  variant?: LabelVariants;
}) {
  return (
    <Box
      backgroundColor={variant === "inverse" ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      padding="space60"
    >
      <Label disabled={disabled} htmlFor="name" variant={variant}>
        Name
      </Label>
      <input disabled={disabled} id="name" />
      <Label disabled={disabled} htmlFor="email" required variant={variant}>
        Email address
      </Label>
      <input disabled={disabled} id="email" required type="email" />
      <Label
        disabled={disabled}
        htmlFor="phone"
        i18nOptionalLabel="(optional)"
        optional
        variant={variant}
      >
        Phone number
      </Label>
      <input disabled={disabled} id="phone" type="tel" />
    </Box>
  );
}

export const Default = meta.story({ render: () => <Fields /> });

export const Disabled = meta.story({ render: () => <Fields disabled /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });

export const DisabledInverse = meta.story({ render: () => <Fields disabled variant="inverse" /> });

export const Translated = meta.story({
  render: () => (
    <fieldset lang="fr">
      <Label as="legend" i18nRequiredLabel="(requis)" required>
        Identité
      </Label>
      <Label htmlFor="first" required>
        Prénom
      </Label>
      <input id="first" required />
      <Label htmlFor="middle" i18nOptionalLabel="(facultatif)" optional>
        Deuxième prénom
      </Label>
      <input id="middle" />
    </fieldset>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Stack gap="space40" orientation="vertical">
      <Label as="div" id="contact">
        Contact details
      </Label>
      <Box aria-labelledby="contact" role="group">
        <Label
          color="colorTextWarningStrong"
          fontWeight="fontWeightLight"
          htmlFor="address"
          marginBottom="space0"
        >
          <Box as="span" display="flex" gap="space20">
            <RequiredDot
              _before={{ backgroundColor: "colorBackgroundDestructiveStrong" }}
              cursor="help"
              decorative
            />
            Address
          </Box>
        </Label>
        <input id="address" required />
        <Label htmlFor="unit">
          Unit{" "}
          <Text as="span" color="colorTextWarningStrong">
            (optional)
          </Text>
        </Label>
        <input id="unit" />
      </Box>
      <Box alignItems="center" display="flex" gap="space20">
        <RequiredDot i18nLabel="Required" />
        Complete fields marked with a dot.
      </Box>
    </Stack>
  ),
});
