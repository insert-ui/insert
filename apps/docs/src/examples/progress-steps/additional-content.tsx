import {
  Avatar,
  Box,
  Button,
  Heading,
  Paragraph,
  ProgressStepComplete,
  ProgressStepContent,
  ProgressStepCurrent,
  ProgressStepIncomplete,
  ProgressSteps,
  Stack,
} from "@insert-ui/react";
import IconBuilding from "@tabler/icons-react/icons/IconBuilding";
import { useState } from "react";

export default function AdditionalContentExample() {
  const [action, setAction] = useState("");

  return (
    <>
      <ProgressSteps orientation="vertical">
        <ProgressStepComplete as="div">
          Data warehouse connected
          <ProgressStepContent>
            <Box paddingX="space10" paddingY="space30">
              <Box display="flex" flexWrap="wrap" gap="space50" paddingY="space40">
                <Avatar
                  icon={IconBuilding}
                  name="Twilio Paste"
                  size="sizeIcon90"
                  variant="entity"
                />
                <Box>
                  <Heading as="h4" variant="heading50">
                    Snowflake
                  </Heading>
                  <Box display="flex" flexDirection="column">
                    <Paragraph>Account: accountname</Paragraph>
                    <Paragraph>Database: snowflakedatabasename</Paragraph>
                    <Paragraph>Warehouse: snowflakewarehousename</Paragraph>
                    <Paragraph>User: bsmith</Paragraph>
                    <Paragraph marginBottom="space0">Password: *****</Paragraph>
                  </Box>
                  <Box marginTop="space80">
                    <Stack gap="space30" orientation="horizontal">
                      <Button onPress={() => setAction("Edit")} variant="secondary">
                        Edit
                      </Button>
                      <Button onPress={() => setAction("Remove")} variant="destructive_secondary">
                        Remove
                      </Button>
                    </Stack>
                  </Box>
                </Box>
              </Box>
            </Box>
          </ProgressStepContent>
        </ProgressStepComplete>
        <ProgressStepCurrent as="div">
          Create a model
          <ProgressStepContent>
            <Box paddingX="space10" paddingY="space30">
              <Paragraph marginBottom="space0">
                Models are SQL queries that define sets of data to sync using Reverse ETL.
              </Paragraph>
              <Box marginTop="space50">
                <Button onPress={() => setAction("Define model")} variant="primary">
                  Define model
                </Button>
              </Box>
            </Box>
          </ProgressStepContent>
        </ProgressStepCurrent>
        <ProgressStepIncomplete as="div">
          Create mapping
          <ProgressStepContent>
            <Box paddingX="space10" paddingY="space30">
              <Paragraph marginBottom="space0">
                Mappings determine how data extracted from your warehouse is mapped to fields in
                Flex.
              </Paragraph>
              <Box marginTop="space50">
                <Button disabled variant="primary">
                  Continue mapping
                </Button>
              </Box>
            </Box>
          </ProgressStepContent>
        </ProgressStepIncomplete>
      </ProgressSteps>
      <Box role="status">{action && `Selected ${action}`}</Box>
    </>
  );
}
