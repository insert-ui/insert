import {
  Label,
  Slider,
  SliderTrack,
  SliderThumb,
  SliderFill,
  SliderRangeLabel,
} from "@insert-ui/react";
import { useId } from "react";

export default function StyleTheParts() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id}>Player count</Label>
      <Slider
        i18nMaxRangeLabel="Maximum value:"
        i18nMinRangeLabel="Minimum value:"
        id={id}
        maxLabel={<SliderRangeLabel fontWeight="fontWeightBold" />}
        minLabel={<SliderRangeLabel color="colorTextSuccess" />}
        step={25}
        thumb={<SliderThumb borderRadius="borderRadius20" height="sizeBase60" width="sizeBase60" />}
        track={<SliderTrack height="sizeBase20" />}
        trackFill={<SliderFill backgroundColor="colorBackgroundSuccess" />}
      />
    </>
  );
}
