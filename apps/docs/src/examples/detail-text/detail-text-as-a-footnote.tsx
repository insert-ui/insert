import { DetailText, Heading, Paragraph } from "@insert-ui/react";

export default function AuthTokens() {
  return (
    <>
      <Heading as="h4" variant="heading20">
        Auth tokens
      </Heading>
      <Paragraph aria-describedby="token-note">
        Use an auth token to authenticate API requests. For HTTP Basic authentication, use your
        Account SID as the username and your auth token as the password. The token gives access to
        all APIs for your account.
      </Paragraph>
      <DetailText id="token-note">
        * Keep your auth tokens in a secure place and rotate them periodically.
      </DetailText>
    </>
  );
}
