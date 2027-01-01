import {
  Box,
  Button,
  Icon,
  Label,
  Option,
  OptionGroup,
  Select,
  SelectElement,
  type SelectProps,
} from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import { useId, useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Select" });

function Fields({
  disabled,
  hasError,
  variant = "default",
}: Pick<SelectProps, "disabled" | "hasError" | "variant">) {
  const id = useId();
  const [number, setNumber] = useState("dogs");
  const [details, setDetails] = useState(false);
  const inverse = variant === "inverse";
  const state = { disabled, variant };

  return (
    <Box
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      display="grid"
      gap="space60"
      gridTemplateColumns="minmax(0, 1fr)"
      maxWidth="size60"
      padding="space50"
    >
      <Box>
        <Label disabled={disabled} htmlFor={id} required variant={variant}>
          Phone number
        </Label>
        <Select
          {...state}
          aria-describedby={hasError || details ? id + "-help" : undefined}
          hasError={hasError}
          id={id}
          insertAfter={
            <Button
              aria-expanded={details}
              aria-label="Number details"
              disabled={disabled}
              onPress={() => setDetails(!details)}
              variant={inverse ? "inverse_link" : "link"}
            >
              <Icon decorative icon={IconInfoCircle} size="sizeIcon20" />
            </Button>
          }
          insertBefore="+1"
          name="number"
          onChange={(event) => setNumber(event.currentTarget.value)}
          required
          value={number}
        >
          <Option value="cats">(415) 555-CATS</Option>
          <Option value="dogs">(415) 555-DOGS</Option>
          <Option disabled value="mice">
            (415) 555-MICE
          </Option>
        </Select>
        {(hasError || details) && (
          <Box id={id + "-help"}>
            {hasError && <Box>Choose a number set up for emergency calls.</Box>}
            {details && <Box>Calls use the US country code.</Box>}
          </Box>
        )}
      </Box>
      <Box>
        <Label disabled={disabled} htmlFor={id + "-product"} variant={variant}>
          Product offering
        </Label>
        <Select {...state} defaultValue="calls" id={id + "-product"}>
          <OptionGroup label="Messaging">
            <Option value="sms">SMS</Option>
          </OptionGroup>
          <OptionGroup label="Voice">
            <Option value="calls">
              Conference calls with recording and transcription for all participants
            </Option>
          </OptionGroup>
        </Select>
      </Box>
      <Box>
        <Label disabled={disabled} htmlFor={id + "-clients"} variant={variant}>
          Mail clients
        </Label>
        <Select
          {...state}
          defaultValue={["mail", "outlook"]}
          id={id + "-clients"}
          multiple
          size={5}
        >
          <OptionGroup label="Desktop">
            <Option value="mail">Apple Mail</Option>
            <Option value="outlook">Outlook</Option>
          </OptionGroup>
          <OptionGroup label="Web">
            <Option value="gmail">Gmail</Option>
          </OptionGroup>
        </Select>
      </Box>
    </Box>
  );
}

export const Default = meta.story({ render: () => <Fields /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });

export const Error = meta.story({ render: () => <Fields hasError /> });

export const InverseError = meta.story({ render: () => <Fields hasError variant="inverse" /> });

export const Disabled = meta.story({ render: () => <Fields disabled /> });

export const InverseDisabled = meta.story({ render: () => <Fields disabled variant="inverse" /> });

export const Custom = meta.story({
  render: () => (
    <SelectElement
      aria-label="Language"
      borderRadius="borderRadius0"
      dir="rtl"
      lang="ar"
      multiple
      padding="space40"
      size={3}
    >
      <OptionGroup fontWeight="fontWeightBold" label="اللغات">
        <Option value="ar">العربية</Option>
        <Option value="en">الإنجليزية</Option>
      </OptionGroup>
    </SelectElement>
  ),
});
