import { Box, Button, Icon, ScreenReaderOnly, Text } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

const projects = [
  { inviter: "Shane Nolan", removed: false, sid: "US01" },
  { inviter: "Ozelle Mohn", removed: false, sid: "US02" },
  { inviter: "Herta Runolfsson", removed: false, sid: "US03" },
  { inviter: "Message admin", removed: false, sid: "US04" },
];

export default function Projects() {
  const [rows, setRows] = useState(projects);
  const [message, setMessage] = useState("Your admin added these projects.");

  function addProject(inviter: string) {
    const sid = `US${rows.length + 1}`;
    setRows([...rows, { inviter, removed: false, sid }]);
    setMessage(`Added project ${sid}.`);
  }

  return (
    <Box display="grid" gap="space40">
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
        <Text as="h4" flexGrow={1} fontSize="fontSize60" fontWeight="fontWeightBold">
          Projects
        </Text>
        <Button onPress={() => addProject("Admin")} variant="secondary">
          Add existing project
        </Button>
        <Button onPress={() => addProject("You")} variant="primary">
          <Icon decorative icon={IconPlus} />
          Create new project
        </Button>
      </Box>
      <output>{message}</output>
      <Box aria-label="Projects" as="table" backgroundColor="colorBackgroundBody" textAlign="start">
        <thead>
          <tr>
            <th scope="col">SID</th>
            <th scope="col">Invited by</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ inviter, removed, sid }) => (
            <Box _even={{ backgroundColor: "colorBackground" }} as="tr" key={sid}>
              <Box as="th" fontWeight="fontWeightNormal" scope="row">
                {sid}
              </Box>
              <Box as="td" padding="space20">
                {inviter}
              </Box>
              <td>
                <Box display="flex" flexWrap="wrap" gap="space30" paddingY="space30">
                  <Button
                    onPress={() => {
                      setRows(
                        rows.map((project) =>
                          project.sid === sid ? { ...project, removed: !removed } : project,
                        ),
                      );
                      setMessage(`${removed ? "Restored" : "Removed"} project ${sid}.`);
                    }}
                    variant={removed ? "link" : "destructive_link"}
                  >
                    {removed ? "Restore" : "Remove"}{" "}
                    <ScreenReaderOnly>project {sid}</ScreenReaderOnly>
                  </Button>
                  {!removed && (
                    <Button
                      onPress={() => setMessage(`Resent the invitation for project ${sid}.`)}
                      variant="link"
                    >
                      Resend <ScreenReaderOnly>invitation for project {sid}</ScreenReaderOnly>
                    </Button>
                  )}
                </Box>
              </td>
            </Box>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}
