import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function Internationalization() {
  const [value, setValue] = useState("credit");

  return (
    <RadioGroup
      i18nRequiredLabel="(requis)"
      lang="fr"
      legend="Choisissez votre mode de paiement"
      name="internationalization"
      onChange={setValue}
      required
      value={value}
    >
      <Radio value="credit">Carte de crédit</Radio>
      <Radio value="paypal">PayPal</Radio>
    </RadioGroup>
  );
}
