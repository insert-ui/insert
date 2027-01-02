import { Alert } from "@insert-ui/react";

export default function Example() {
  return (
    <Alert i18nWarningLabel="Warning" variant="warning">
      <strong>Some information on this page may be out of date.</strong> This page was last updated
      at 9:00 a.m. PST. We’re investigating the issue.
    </Alert>
  );
}
