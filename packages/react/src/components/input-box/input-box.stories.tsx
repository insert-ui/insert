import {
  Box,
  Icon,
  InputBox,
  InputChevronWrapper,
  getInputChevronIconColor,
  type InputBoxProps,
} from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useId } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "InputBox" });

type State = Pick<InputBoxProps, "variant" | "disabled" | "readOnly" | "hasError">;

function Fields({ disabled, hasError, readOnly, variant = "default" }: State) {
  const id = useId();
  const inverse = variant === "inverse";
  const state = { disabled, hasError, readOnly, variant };

  const control = {
    "aria-describedby": hasError ? id : undefined,
    "aria-invalid": hasError,
    background: "none",
    border: "none",
    color: inverse ? "colorTextInverse" : "colorText",
    disabled,
    flex: "1",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    lineHeight: "lineHeight20",
    minWidth: "size0",
    outline: "none",
    padding: "space30",
    readOnly,
  } as const;

  return (
    <Box
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      display="grid"
      gap="space40"
      maxWidth="size50"
      padding="space50"
    >
      <label htmlFor={id + "notes"}>Delivery notes</label>
      <InputBox {...state}>
        <Box
          as="textarea"
          {...control}
          defaultValue="Leave at reception"
          id={id + "notes"}
          rows={2}
        />
      </InputBox>
      <InputBox {...state} display="none" type="hidden">
        <input name="reference" type="hidden" value="123" />
      </InputBox>
      <label htmlFor={id + "price"}>Price in dollars</label>
      <InputBox {...state} insertBefore="$">
        <Box as="input" {...control} defaultValue="25" id={id + "price"} />
      </InputBox>
      <label htmlFor={id + "weight"}>Weight in kilograms</label>
      <InputBox {...state} insertAfter="kg">
        <Box as="input" {...control} defaultValue="5" id={id + "weight"} />
      </InputBox>
      <label htmlFor={id + "rate"}>Hourly rate in dollars</label>
      <InputBox {...state} insertAfter="/hr" insertBefore="$">
        <Box as="input" {...control} defaultValue="45" id={id + "rate"} />
      </InputBox>
      <label htmlFor={id + "limit"}>Daily limit in dollars</label>
      <InputBox {...state} insertAfter="/day" insertBefore="$">
        <Box display="flex" flex="1" minWidth="size0" position="relative">
          {readOnly ? (
            <Box as="input" {...control} defaultValue="100" id={id + "limit"} />
          ) : (
            <Box
              as="select"
              {...control}
              appearance="none"
              id={id + "limit"}
              paddingRight="space100"
            >
              <option>100</option>
              <option>200</option>
            </Box>
          )}
          <InputChevronWrapper>
            <Icon
              color={getInputChevronIconColor(variant, disabled, readOnly)}
              decorative
              icon={IconChevronDown}
            />
          </InputChevronWrapper>
        </Box>
      </InputBox>
      {hasError && <Box id={id}>The delivery details have expired. Enter new values.</Box>}
    </Box>
  );
}

export const Default = meta.story({ render: () => <Fields /> });

export const ReadOnly = meta.story({ render: () => <Fields readOnly /> });

export const Disabled = meta.story({ render: () => <Fields disabled /> });

export const Error = meta.story({ render: () => <Fields hasError /> });

export const Inverse = meta.story({ render: () => <Fields variant="inverse" /> });

export const InverseReadOnly = meta.story({ render: () => <Fields readOnly variant="inverse" /> });

export const InverseDisabled = meta.story({ render: () => <Fields disabled variant="inverse" /> });

export const InverseError = meta.story({ render: () => <Fields hasError variant="inverse" /> });
