import { CheckboxDisclaimer } from "@insert-ui/react";

export default function Disclaimer() {
  return (
    <CheckboxDisclaimer name="disclaimer" value="disclaimer">
      I declare that the information above is accurate. I understand that Twilio will use it to
      verify my identity and share it with local telecommunications providers or authorities if
      local law requires this. I understand that Twilio may take phone numbers out of service if the
      information is false or inaccurate.
    </CheckboxDisclaimer>
  );
}
