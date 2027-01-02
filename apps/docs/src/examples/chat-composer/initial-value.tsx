import { ChatComposer } from "@insert-ui/react";

export default function Example() {
  return (
    <ChatComposer
      ariaLabel="A initial value chat composer"
      config={{
        namespace: "customer-chat",
        onError(error) {
          throw error;
        },
      }}
      initialValue="This is my initial value"
    />
  );
}
