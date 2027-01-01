import {
  Box,
  CornerOrnament,
  CornerOrnamentBase,
  CornerOrnamentContainer,
  Icon,
  Stack,
} from "@insert-ui/react";
import IconTable from "@tabler/icons-react/icons/IconTable";

export default function RelatedAvatars() {
  return (
    <Stack gap="space90" orientation="horizontal">
      <CornerOrnamentContainer cornerOrnamentType="avatar" size="sizeIcon80">
        <CornerOrnamentBase>
          <Box
            alt="Tri O'Hara"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon80"
            src="/table/avatar4.png"
          />
        </CornerOrnamentBase>
        <CornerOrnament>
          <Box
            alt="Twilio"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon30"
            src="/corner-ornament/avatar5.png"
          />
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="avatar" size="sizeIcon80">
        <CornerOrnamentBase>
          <Icon color="colorTextIcon" icon={IconTable} size="sizeIcon80" title="Data table" />
        </CornerOrnamentBase>
        <CornerOrnament>
          <Box
            alt="Tri O'Hara"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon30"
            src="/table/avatar4.png"
          />
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="avatar" position="top_end" size="sizeIcon80">
        <CornerOrnamentBase>
          <Box
            alt="Tri O'Hara"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon80"
            src="/table/avatar4.png"
          />
        </CornerOrnamentBase>
        <CornerOrnament>
          <Box
            alt="Twilio"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon30"
            src="/corner-ornament/avatar5.png"
          />
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="avatar" position="top_end" size="sizeIcon80">
        <CornerOrnamentBase>
          <Icon color="colorTextIcon" icon={IconTable} size="sizeIcon80" title="Data table" />
        </CornerOrnamentBase>
        <CornerOrnament>
          <Box
            alt="Tri O'Hara"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon30"
            src="/table/avatar4.png"
          />
        </CornerOrnament>
      </CornerOrnamentContainer>
    </Stack>
  );
}
