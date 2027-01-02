import { ChatComposer } from "@insert-ui/react";
import { $getRoot, $createParagraphNode, $createTextNode } from "lexical";

export default function Example() {
  return (
    <ChatComposer
      ariaLabel="A rich text chat composer"
      config={{
        editorState() {
          const root = $getRoot();

          if (root.getFirstChild() === null) {
            root.append(
              $createParagraphNode().append(
                $createTextNode("Hello "),
                $createTextNode("world! ").toggleFormat("bold"),
                $createTextNode("This is a "),
                $createTextNode("chat composer ").toggleFormat("italic"),
                $createTextNode("with rich text functionality."),
              ),
            );
          }
        },
        namespace: "customer-chat",
        onError(error) {
          throw error;
        },
      }}
    />
  );
}
