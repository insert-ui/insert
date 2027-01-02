import { useId, useState } from "react";
import {
  VisualPickerRadioGroup,
  VisualPickerRadio,
  Avatar,
  AvatarGroup,
  Badge,
  Box,
  Text,
} from "@insert-ui/react";
import IconCode from "@tabler/icons-react/icons/IconCode";
import IconUsers from "@tabler/icons-react/icons/IconUsers";

const sites = [
  { enabled: true, name: "My first site", users: ["Ana", "Bo", "Chi"] },
  { enabled: false, name: "Test site", users: ["Ana", "Chi"] },
  { enabled: true, name: "ACME", users: ["Bo", "Chi", "Dan"] },
];

export default function CheckedExample() {
  const [source, setSource] = useState("My first site");

  return (
    <VisualPickerRadioGroup
      helpText="The source sends data to the client."
      legend="Select a data source"
      name={useId()}
      onChange={setSource}
      value={source}
    >
      {sites.map(({ enabled, name, users }) => (
        <VisualPickerRadio key={name} labelText={name + " (website)"} value={name}>
          <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
            <Avatar
              aria-hidden="true"
              color="decorative20"
              icon={IconCode}
              name="Website"
              size="sizeIcon90"
              variant="entity"
            />
            <Box flex="1">
              <Text as="div" fontWeight="fontWeightSemibold">
                {name}
              </Text>
              <Text as="div" color="colorTextWeak">
                Website
              </Text>
            </Box>
            <Badge as="span" variant={enabled ? "success" : "neutral"}>
              {enabled ? "Enabled" : "Offline"}
            </Badge>
            <AvatarGroup size="sizeIcon20" variant="user">
              {users.map((user) => (
                <Avatar icon={IconUsers} key={user} name={user} />
              ))}
            </AvatarGroup>
          </Box>
        </VisualPickerRadio>
      ))}
    </VisualPickerRadioGroup>
  );
}
