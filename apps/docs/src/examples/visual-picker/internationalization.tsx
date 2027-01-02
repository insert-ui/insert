import { useId, useState } from "react";
import { VisualPickerCheckboxGroup, VisualPickerCheckbox } from "@insert-ui/react";

const options = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

export default function InternationalizationExample() {
  const [selection, setSelection] = useState<Array<string>>([]);

  return (
    <VisualPickerCheckboxGroup
      i18nRequiredLabel="(obligatorio)"
      lang="es"
      legend="Días de la semana"
      name={useId()}
      required
    >
      {options.map((name) => (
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
          {name}
        </VisualPickerCheckbox>
      ))}
    </VisualPickerCheckboxGroup>
  );
}
