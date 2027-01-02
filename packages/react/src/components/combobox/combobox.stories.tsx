import { Button as Trigger } from "react-aria-components/Button";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import {
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxGroup,
  ComboboxListboxOption,
  ComboboxPopover,
  HelpText,
  Icon,
} from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { Label } from "react-aria-components/Label";
import { Header } from "react-aria-components/Header";
import { I18nProvider } from "react-aria-components/I18nProvider";
import { useId, useRef, useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({
  decorators: [
    function Themed(Story) {
      const container = useRef<HTMLDivElement>(null);

      return (
        <Box ref={container}>
          <UNSAFE_PortalProvider getContainer={() => container.current}>
            <Story />
          </UNSAFE_PortalProvider>
        </Box>
      );
    },
  ],
  title: "Combobox",
});

const products = [
  "Messaging",
  "Voice",
  "Video",
  "Verify",
  "Conversations",
  "Flex",
  "Email",
  "Studio",
];

function Products({
  disabled = false,
  invalid = false,
  inverse = false,
  multiple = false,
  readOnly = false,
}: {
  disabled?: boolean;
  invalid?: boolean;
  inverse?: boolean;
  multiple?: boolean;
  readOnly?: boolean;
}) {
  const help = useId();

  return (
    <I18nProvider locale="es">
      <Box
        backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
        color={inverse ? "colorTextInverse" : "colorText"}
        lang="es"
        padding="space50"
      >
        <Combobox
          allowsEmptyCollection
          aria-describedby={help}
          defaultValue={multiple ? ["Voice", "Video"] : "Voice"}
          disabledKeys={["Flex"]}
          isDisabled={disabled}
          isInvalid={invalid}
          isReadOnly={readOnly}
          maxWidth={["size30", "size40"]}
          menuTrigger="focus"
          selectionMode={multiple ? "multiple" : "single"}
        >
          <Box as={Label} display="block" marginBottom="space20">
            Productos
          </Box>
          <ComboboxInput
            insertAfter={
              <Box
                _disabled={{ cursor: "not-allowed" }}
                aria-label="Mostrar opciones"
                as={Trigger}
                background="none"
                border="none"
                color={inverse ? "colorTextInverse" : "colorTextIcon"}
                cursor="pointer"
                padding="space0"
              >
                <Icon decorative icon={IconChevronDown} />
              </Box>
            }
            pills={
              multiple
                ? {
                    i18nKeyboardControls: "Usa las flechas para navegar. Pulsa Supr para quitar.",
                    i18nSelectedItemsLabel: "Productos seleccionados",
                    maxHeight: "size20",
                  }
                : undefined
            }
            variant={inverse ? "inverse" : "default"}
          />
          <ComboboxPopover>
            <ComboboxListbox renderEmptyState={() => <Box padding="space30">Sin resultados</Box>}>
              {products.map((name) => (
                <ComboboxListboxOption id={name} key={name}>
                  {name}
                </ComboboxListboxOption>
              ))}
            </ComboboxListbox>
          </ComboboxPopover>
          <HelpText
            id={help}
            variant={
              invalid ? (inverse ? "error_inverse" : "error") : inverse ? "inverse" : "default"
            }
          >
            {invalid ? "Elige otro producto." : "Busca por nombre."}
          </HelpText>
        </Combobox>
      </Box>
    </I18nProvider>
  );
}

export const Single = meta.story({ render: () => <Products /> });

export const Multiple = meta.story({ render: () => <Products multiple /> });

export const Disabled = meta.story({ render: () => <Products disabled multiple /> });

export const ReadOnly = meta.story({ render: () => <Products readOnly /> });

export const Invalid = meta.story({ render: () => <Products invalid /> });

export const Inverse = meta.story({ render: () => <Products inverse /> });

export const InverseError = meta.story({ render: () => <Products invalid inverse multiple /> });

function GroupedProducts() {
  const [query, setQuery] = useState("");
  const matches = products.filter((product) => product.toLowerCase().includes(query.toLowerCase()));

  return (
    <Combobox
      aria-label="Product"
      inputValue={query}
      items={matches}
      menuTrigger="focus"
      onInputChange={setQuery}
      width="size30"
    >
      <ComboboxInput placeholder="Product" />
      <ComboboxPopover offset={12}>
        <ComboboxListbox paddingY="space40">
          <ComboboxListboxGroup>
            <Header>Communication</Header>
            {matches.map((item) => (
              <ComboboxListboxOption id={item} key={item} paddingX="space50">
                {item}
              </ComboboxListboxOption>
            ))}
          </ComboboxListboxGroup>
        </ComboboxListbox>
      </ComboboxPopover>
    </Combobox>
  );
}

export const Groups = meta.story({ render: () => <GroupedProducts /> });
