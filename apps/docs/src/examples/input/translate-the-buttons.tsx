import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function TranslateTheButtons() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" lang="es" padding="space50">
      <Label htmlFor={id}>Cantidad de recarga</Label>
      <Input
        aria-describedby={id + "-help"}
        defaultValue="0"
        i18nStepDownLabel="decrementar"
        i18nStepUpLabel="incrementar"
        id={id}
        max="1000"
        min="0"
        name="cantidad_de_recarga"
        type="number"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        La cantidad máxima es $1,000.
      </Text>
    </Box>
  );
}
