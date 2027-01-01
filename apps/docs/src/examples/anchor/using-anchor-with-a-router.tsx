import { Box } from "@insert-ui/react";

export default function RouterExample() {
  return (
    <Box
      as="iframe"
      border="none"
      htmlHeight={500}
      htmlWidth="100%"
      loading="lazy"
      sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
      src="https://codesandbox.io/embed/using-anchor-with-react-router-butmi?fontsize=14&hidenavigation=1&theme=dark"
      title="Using Anchor with React Router"
    />
  );
}
