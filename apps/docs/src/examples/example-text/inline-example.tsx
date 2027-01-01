import { ExampleText, Paragraph } from "@insert-ui/react";

export default function InlineExample() {
  return (
    <Paragraph>
      To create your account, provide your full name, a valid email address and a secure password.
      Your password must contain at least eight characters, including uppercase letters, lowercase
      letters, numbers and a special character. For example,{" "}
      <ExampleText>!Password@123</ExampleText>. You may need to verify your email address with a
      link in your inbox.
    </Paragraph>
  );
}
