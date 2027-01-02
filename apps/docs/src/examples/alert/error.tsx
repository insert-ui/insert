import { Alert, Anchor } from "@insert-ui/react";

export default function Example() {
  return (
    <Alert i18nErrorLabel="Error" variant="error">
      <strong>Update your billing information or we’ll suspend your account on March 2.</strong> We
      couldn’t renew your subscription with the information we have.{" "}
      <Anchor
        _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
        href="#error"
      >
        Update billing information
      </Anchor>
    </Alert>
  );
}
