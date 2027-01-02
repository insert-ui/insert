import {
  Box,
  Callout,
  CalloutHeading,
  CalloutText,
  CalloutList,
  CalloutListItem,
  Button,
} from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Callout" });

const messages = [
  [
    "neutral",
    "Information",
    "Find your category ID",
    "Look for up to five letters or numbers on the dashboard.",
  ],
  ["success", "Success", "Messages sent", "Check the delivery report for details."],
  ["warning", "Warning", "Permissions change in 30 days", "Update your settings to keep access."],
  ["error", "Error", "Missing values", "Enter your street address."],
  ["new", "New", "Early access", "Try personalized delivery alerts."],
] as const;

export const Variants = meta.story({
  render: () => (
    <Box display="grid" gap="space60">
      {messages.map(([variant, label, title, body]) => (
        <Callout i18nLabel={label} key={variant} variant={variant}>
          <CalloutHeading as="h2">{title}</CalloutHeading>
          <CalloutText>{body}</CalloutText>
        </Callout>
      ))}
    </Box>
  ),
});

export const Lists = meta.story({
  render: () => (
    <Box display="grid" gap="space60">
      {messages.map(([variant, label], index) => (
        <Callout i18nLabel={label} key={variant} variant={variant}>
          <CalloutHeading>Check for personal data</CalloutHeading>
          <CalloutList as={index % 2 === 0 ? "ul" : "ol"}>
            <CalloutListItem>Name</CalloutListItem>
            <CalloutListItem>Email</CalloutListItem>
            <CalloutListItem>Phone number</CalloutListItem>
          </CalloutList>
        </Callout>
      ))}
    </Box>
  ),
});

function ConferenceNotice() {
  const [visible, setVisible] = useState(true);

  return visible ? (
    <Callout
      i18nDismissLabel="Fermer le message"
      i18nLabel="Nouveauté"
      lang="fr"
      onDismiss={() => setVisible(false)}
      variant="new"
    >
      <CalloutText>
        Les modifications des paramètres s’appliquent uniquement aux conférences créées au cours des
        30 derniers jours.
      </CalloutText>
    </Callout>
  ) : (
    <Button lang="fr" onPress={() => setVisible(true)}>
      Afficher le message
    </Button>
  );
}

export const Dismissible = meta.story({ render: () => <ConferenceNotice /> });

export const Customized = meta.story({
  render: () => (
    <Callout
      borderRadius="borderRadius30"
      i18nLabel="Success"
      marginY="space70"
      padding={{ base: "space40", sm: "space70" }}
      variant="success"
    >
      <CalloutHeading fontWeight="fontWeightBold">Import complete</CalloutHeading>
      <CalloutText color="colorText">Two files added.</CalloutText>
      <CalloutList as="ol" rowGap="space10" start={3}>
        <CalloutListItem fontWeight="fontWeightMedium">Contacts</CalloutListItem>
        <CalloutListItem>Teams</CalloutListItem>
      </CalloutList>
    </Callout>
  ),
});
