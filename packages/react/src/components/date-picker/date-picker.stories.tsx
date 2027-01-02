import {
  Box,
  DatePicker,
  Icon,
  Label,
  RequiredDot,
  Stack,
  Text,
  type DatePickerProps,
} from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Date Picker" });

function Fields({ variant }: Pick<DatePickerProps, "variant">) {
  const inverse = variant === "inverse";

  return (
    <Stack
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      gap="space60"
      orientation="vertical"
      padding="space60"
    >
      <Text as="p" color={inverse ? "colorTextInverse" : "colorText"}>
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Box>
        <Label htmlFor="stonewall" variant={variant}>
          What day did the Stonewall riots begin?
        </Label>
        <DatePicker aria-describedby="hint" id="stonewall" variant={variant} />
        <Text as="p" color={inverse ? "colorTextInverse" : "colorText"} id="hint">
          Enter a date above.
        </Text>
      </Box>
      <Box>
        <Label htmlFor="juneteenth" required variant={variant}>
          When was the abolition of slavery announced in Galveston Bay, Texas?
        </Label>
        <DatePicker id="juneteenth" required variant={variant} />
      </Box>
      <Box>
        <Label htmlFor="massacre" variant={variant}>
          When did the Jallianwala Bagh massacre take place?
        </Label>
        <DatePicker aria-describedby="error" hasError id="massacre" variant={variant} />
        <Text as="p" color={inverse ? "colorTextInverse" : "colorText"} id="error">
          <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> Check the year. The massacre
          took place in 1919.
        </Text>
      </Box>
      <Box>
        <Label disabled htmlFor="loving" variant={variant}>
          When did the Supreme Court decide Loving v. Virginia?
        </Label>
        <DatePicker defaultValue="1967-06-12" disabled id="loving" variant={variant} />
      </Box>
      <Box>
        <Label htmlFor="statement" variant={variant}>
          When was the Combahee River Collective Statement published?
        </Label>
        <DatePicker defaultValue="1977-04-01" id="statement" readOnly variant={variant} />
      </Box>
      <Box>
        <Label htmlFor="founding" variant={variant}>
          When was Planned Parenthood founded in the US?
        </Label>
        <DatePicker
          _focus={{ fontWeight: "fontWeightBold" }}
          defaultValue="1916-10-16"
          fontSize={["fontSize30", "fontSize40"]}
          id="founding"
          variant={variant}
        />
      </Box>
      <Box>
        <Label htmlFor="pride" variant={variant}>
          When does this year’s LGBTQ+ Pride month begin in the US?
        </Label>
        <DatePicker
          element="CUSTOM_DATE"
          fontWeight="fontWeightBold"
          id="pride"
          paddingLeft="space60"
          variant={variant}
        />
      </Box>
    </Stack>
  );
}

export const Default = meta.story({ render: () => <Fields variant="default" /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });
