import { Box, Label, TextArea, type TextAreaProps } from "@insert-ui/react";
import { useId } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Textarea" });

function Fields({ variant = "default" }: Pick<TextAreaProps, "variant">) {
  const id = useId();
  const inverse = variant === "inverse";

  return (
    <Box
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      display="grid"
      gap="space40"
      maxWidth="size60"
      padding="space50"
    >
      <Box>
        <Label htmlFor={id} required variant={variant}>
          Message (required)
        </Label>
        <TextArea id={id} name="message" placeholder="Ahoy, World!" required variant={variant} />
      </Box>
      <Box>
        <Label htmlFor={id + "bio"} variant={variant}>
          Short biography
        </Label>
        <TextArea
          id={id + "bio"}
          insertAfter="Optional"
          insertBefore="Bio"
          maxRows={7}
          minRows={2}
          resize="vertical"
          variant={variant}
        />
      </Box>
      <Box>
        <Label htmlFor={id + "error"} variant={variant}>
          Description
        </Label>
        <TextArea aria-describedby={id + "help"} hasError id={id + "error"} variant={variant} />
        <Box id={id + "help"}>Enter a description.</Box>
      </Box>
      <Box>
        <Label disabled htmlFor={id + "disabled"} variant={variant}>
          Legal use only
        </Label>
        <TextArea
          defaultValue="Awaiting review"
          disabled
          id={id + "disabled"}
          insertAfter="Notes"
          insertBefore="Case"
          variant={variant}
        />
      </Box>
      <Box>
        <Label htmlFor={id + "readonly"} variant={variant}>
          Company information
        </Label>
        <TextArea
          id={id + "readonly"}
          readOnly
          value="Twilio powers the future of business communications."
          variant={variant}
        />
      </Box>
    </Box>
  );
}

export const Default = meta.story({ render: () => <Fields /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });

export const Customized = meta.story({
  render: () => (
    <TextArea
      _focus={{ fontStyle: "italic" }}
      aria-label="Notes"
      defaultValue="Leave at reception"
      fontWeight="fontWeightBold"
      padding={{ base: "space40", md: "space60" }}
    />
  ),
});
