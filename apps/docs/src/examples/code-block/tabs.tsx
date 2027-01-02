import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTab,
  CodeBlockTabList,
  CodeBlockTabPanel,
  CodeBlockWrapper,
} from "@insert-ui/react";

export default function TabExample() {
  return (
    <CodeBlockWrapper>
      <CodeBlockHeader as="h4">Sending SMS using the Programmable SMS API</CodeBlockHeader>
      <CodeBlockTabList aria-label="Programming language">
        <CodeBlockTab id="node">Node.js</CodeBlockTab>
        <CodeBlockTab id="csharp">C#</CodeBlockTab>
      </CodeBlockTabList>
      <CodeBlockTabPanel id="node">
        <CodeBlock
          code={`// Download the helper library from https://www.twilio.com/docs/node/install
// Your Account Sid and Auth Token from twilio.com/console
// and set the environment variables. See http://twil.io/secure
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require('twilio')(accountSid, authToken);

client.messages
  .create({
      body: 'This is the ship that made the Kessel Run in fourteen parsecs?',
      from: '+15017122661',
      to: '+15558675310'
    })
  .then(message => console.log(message.sid));`}
          i18nCopyLabelAfter="Copied!"
          i18nCopyLabelBefore="Copy code block"
          i18nCopyLabelError="Copy failed. Select and copy the code manually."
          language="javascript"
          maxLines={10}
        />
      </CodeBlockTabPanel>
      <CodeBlockTabPanel id="csharp">
        <CodeBlock
          code={`// Install the C# / .NET helper library from twilio.com/docs/csharp/install

using System;
using Twilio;
using Twilio.Rest.Api.V2010.Account;

class Program
{
    static void Main(string[] args)
    {
        // Find your Account Sid and Token at twilio.com/console
        // and set the environment variables. See http://twil.io/secure
        string accountSid = Environment.GetEnvironmentVariable("TWILIO_ACCOUNT_SID");
        string authToken = Environment.GetEnvironmentVariable("TWILIO_AUTH_TOKEN");

        TwilioClient.Init(accountSid, authToken);

        var message = MessageResource.Create(
            body: "This is the ship that made the Kessel Run in fourteen parsecs?",
            from: new Twilio.Types.PhoneNumber("+15017122661"),
            to: new Twilio.Types.PhoneNumber("+15558675310")
        );

        Console.WriteLine(message.Sid);
    }
}`}
          i18nCopyLabelAfter="Copied!"
          i18nCopyLabelBefore="Copy code block"
          i18nCopyLabelError="Copy failed. Select and copy the code manually."
          language="csharp"
          maxLines={10}
        />
      </CodeBlockTabPanel>
    </CodeBlockWrapper>
  );
}
