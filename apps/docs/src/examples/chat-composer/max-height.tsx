import { ChatComposer } from "@insert-ui/react";
import { $getRoot, $createParagraphNode, $createTextNode } from "lexical";

export default function Example() {
  return (
    <ChatComposer
      ariaLabel="A max height chat composer"
      config={{
        editorState() {
          const root = $getRoot();

          if (root.getFirstChild() === null) {
            for (let i = 0; i < 10; i++) {
              root.append(
                $createParagraphNode().append(
                  $createTextNode("this is a really really long initial value"),
                ),
              );
            }
          }
        },
        namespace: "customer-chat",
        onError(error) {
          throw error;
        },
      }}
      maxHeight="size10"
    />
  );
}
