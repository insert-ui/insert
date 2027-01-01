import { Box, DetailText, Text } from "@insert-ui/react";

const users = [
  { email: "adam@brown.com", name: "Adam Brown", tasks: 35 },
  { email: "adriana@lovelock.com", name: "Adriana Lovelock", tasks: 28 },
  { email: "amanda@cutlack.com", name: "Amanda Cutlack", tasks: 7 },
];

export default function UserSkills() {
  return (
    <Box as="table" textAlign="left">
      <thead>
        <tr>
          <th scope="col">User</th>
          <th scope="col">Skills</th>
          <Box as="th" scope="col" textAlign="right">
            Tasks
          </Box>
        </tr>
      </thead>
      <tbody>
        {users.map(({ email, name, tasks }) => (
          <tr key={email}>
            <Box
              as="th"
              overflowWrap="anywhere"
              paddingRight="space30"
              paddingY="space30"
              scope="row"
            >
              <Text as="span">{name}</Text>
              <DetailText marginTop="space0">{email}</DetailText>
            </Box>
            <td>English, French, Sales, Spanish</td>
            <Box as="td" textAlign="right">
              {tasks}
            </Box>
          </tr>
        ))}
      </tbody>
    </Box>
  );
}
