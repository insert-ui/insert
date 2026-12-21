import { longhands, type StyleProps } from "./contract.ts";

type Scalar = string | number | null | undefined;

type Layer = { [name: string]: Scalar | ReadonlyArray<Scalar> | Layer };

function apply(target: Layer, layer: Layer) {
  const entries = Object.entries(layer).sort(
    ([a], [b]) => longhands(b).length - longhands(a).length,
  );

  for (const [key, value] of entries) {
    if (value == null) {
      continue;
    }

    if (key.startsWith("_")) {
      // SAFETY: State keys always hold nested style objects. They cannot also be CSS properties.
      const nested = (target[key] ??= {}) as Layer;
      // SAFETY: The only non-array object in a style layer is a state.
      apply(nested, value as Layer);
      continue;
    }

    for (const prop of longhands(key)) {
      const previous = target[prop];

      if (!Array.isArray(previous) && !Array.isArray(value)) {
        target[prop] = value;
        continue;
      }

      const result = Array.isArray(previous) ? [...previous] : [previous];
      const values = Array.isArray(value) ? value : [value];

      for (const [index, item] of values.entries()) {
        if (item != null) {
          result[index] = item;
        }
      }

      target[prop] = result;
    }
  }
}

export function mergeStyles(...layers: Array<StyleProps>): StyleProps {
  const result: Layer = {};

  for (const layer of layers) {
    apply(result, layer);
  }

  // SAFETY: Expansion only copies checked values to longhands in the same token category.
  return result as StyleProps;
}
