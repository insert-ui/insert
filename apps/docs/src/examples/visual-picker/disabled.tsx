import { useId, useState } from "react";
import {
  VisualPickerCheckboxGroup,
  VisualPickerCheckbox,
  Avatar,
  AvatarGroup,
  Box,
  Text,
} from "@insert-ui/react";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconVideo from "@tabler/icons-react/icons/IconVideo";
import IconMail from "@tabler/icons-react/icons/IconMail";
import IconUser from "@tabler/icons-react/icons/IconUser";

const options = [
  { count: "4,770", icon: IconMessage, name: "SMS" },
  { count: "593", icon: IconPhone, name: "Voice" },
  { count: "86", icon: IconVideo, name: "Video" },
  { count: "6,081", icon: IconMail, name: "Email" },
];

export default function DisabledExample() {
  const [selection, setSelection] = useState<Array<string>>([]);

  return (
    <VisualPickerCheckboxGroup
      disabled
      helpText="The message will be delivered to all selected recipients."
      legend="Select one or more services for your scheduled message"
      name={useId()}
    >
      {options.map(({ count, icon, name }) => (
        <VisualPickerCheckbox
          checked={selection.includes(name)}
          key={name}
          labelText={name}
          onChange={(event) =>
            setSelection(
              event.currentTarget.checked
                ? [...selection, name]
                : selection.filter((item) => item !== name),
            )
          }
          value={name}
        >
          <Box
            alignItems="center"
            display="flex"
            filter="grayscale(1)"
            flexWrap="wrap"
            gap="space40"
          >
            <Avatar
              aria-hidden="true"
              color="decorative20"
              icon={icon}
              name={name}
              size="sizeIcon90"
              variant="entity"
            />
            <Box flex="1">
              <Text as="div" color="colorTextWeak" fontWeight="fontWeightSemibold">
                {name}
              </Text>
              <Text as="div" color="colorTextWeak">
                {count} recipients
              </Text>
            </Box>
            <AvatarGroup size="sizeIcon20" variant="user">
              {["Ana", "Bo", "Chi"].map((user) => (
                <Avatar icon={IconUser} key={user} name={user} />
              ))}
            </AvatarGroup>
          </Box>
        </VisualPickerCheckbox>
      ))}
    </VisualPickerCheckboxGroup>
  );
}
