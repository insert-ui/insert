import { CodeBlock, CodeBlockHeader, CodeBlockWrapper } from "@insert-ui/react";

export default function MultiLineExample() {
  return (
    <CodeBlockWrapper>
      <CodeBlockHeader as="h4">PHP</CodeBlockHeader>
      <CodeBlock
        code={String.raw`<?php
require __DIR__ . '/vendor/autoload.php';
use Twilio\Rest\Client;

// Your Account SID and Auth Token from twilio.com/console
$account_sid = 'XXXXXXXXXXXXXXXXXXXXXXXXXXXX';
$auth_token = 'your_auth_token';
// In production, these should be environment variables. E.g.:
// $auth_token = $_ENV["TWILIO_AUTH_TOKEN"]

// A Twilio number you own with SMS capabilities
$twilio_number = "+15017122661";

$client = new Client($account_sid, $auth_token);
$client->messages->create(
    // Where to send a text message (your cell phone?)
    '+15558675310',
    array(
        'from' => $twilio_number,
        'body' => 'I sent this message in under 10 minutes!'
    )
);`}
        externalLink="https://github.com/TwilioDevEd/api-snippets/blob/fcbd8c3c53e91bd8e1eddad1e6427d41d87b4d66/quickstart/php/sms/send_sms/send_sms.5.x.php"
        i18nCopyLabelAfter="Copied!"
        i18nCopyLabelBefore="Copy code block"
        i18nCopyLabelError="Copy failed. Select and copy the code manually."
        i18nLinkLabel="Open code block in new page"
        language="php"
        maxLines={10}
      />
    </CodeBlockWrapper>
  );
}
