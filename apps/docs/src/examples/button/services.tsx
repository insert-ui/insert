import { Box, Button, Icon, Text } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

const services = [
  { date: "19 Jul 2020", name: "Montaño - Valencia", sid: "IS01" },
  { date: "1 Feb 2019", name: "Mante Inc", sid: "IS02" },
  { date: "23 Jul 2019", name: "Dooley, Hirthe and Cormier", sid: "IS03" },
  { date: "27 Mar 2020", name: "Kihn - Ondricka", sid: "IS04" },
];

export default function Services() {
  const [rows, setRows] = useState(services);
  const next = rows.length + 1;

  return (
    <Box display="grid" gap="space40">
      <Box
        alignItems="center"
        display="flex"
        flexWrap="wrap"
        gap="space30"
        justifyContent="space-between"
      >
        <Text as="h3" fontSize="fontSize60" fontWeight="fontWeightBold">
          Services
        </Text>
        <Button
          onPress={() =>
            setRows([...rows, { date: "Today", name: `Service ${next}`, sid: `IS${next}` }])
          }
          variant="primary"
        >
          <Icon decorative icon={IconPlus} />
          Create new service
        </Button>
      </Box>
      <Text as="p">
        Use a separate service for each use case or environment. Each service keeps your
        conversations and your recipients’ data separate.
      </Text>
      <Box aria-label="Services" as="table" backgroundColor="colorBackgroundBody" textAlign="start">
        <thead>
          <tr>
            <th scope="col">Friendly name</th>
            <th scope="col">SID</th>
            <th scope="col">Date</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ date, name, sid }) => (
            <Box _even={{ backgroundColor: "colorBackground" }} as="tr" key={sid}>
              <Box as="th" fontWeight="fontWeightNormal" paddingY="space30" scope="row">
                <Text
                  _focusVisible={{ boxShadow: "shadowFocus" }}
                  _hover={{ color: "colorTextLinkStrong" }}
                  as="a"
                  color="colorTextLink"
                  href={`#service-${sid}`}
                  textDecoration="underline"
                >
                  {name}
                </Text>
              </Box>
              <Box as="td" paddingX="space20">
                {sid}
              </Box>
              <td>{date}</td>
            </Box>
          ))}
        </tbody>
      </Box>
      <details>
        <summary>Service details ({rows.length})</summary>
        {rows.map(({ name, sid }) => (
          <Text as="p" id={`service-${sid}`} key={sid} overflowWrap="anywhere" tabIndex={-1}>
            {name} · /Services/{sid}/Conversations
          </Text>
        ))}
      </details>
    </Box>
  );
}
