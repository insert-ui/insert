import { Spinner, Text } from "@insert-ui/react";

export default function SavingChanges() {
  return (
    <Text alignItems="center" display="flex" gap="space20">
      <Spinner decorative delay={0} />
      Saving changes
    </Text>
  );
}
