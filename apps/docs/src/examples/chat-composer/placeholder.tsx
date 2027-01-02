import { ChatComposer } from "@insert-ui/react";

export default function Example() {
  return (
    <ChatComposer
      ariaLabel="A placeholder chat composer"
      config={{
        namespace: "customer-chat",
        onError(error) {
          throw error;
        },
      }}
      placeholder="Chat text"
    />
  );
}
