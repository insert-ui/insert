import { Callout, CalloutHeading, CalloutText, Paragraph } from "@insert-ui/react";

export default function CalloutWithMargin() {
  return (
    <>
      <Paragraph>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
        voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
        cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </Paragraph>
      <Callout i18nLabel="Information" marginY="space70" variant="neutral">
        <CalloutHeading as="h4">Accessibility insight</CalloutHeading>
        <CalloutText>Make sure every Input is associated with a Label.</CalloutText>
      </Callout>
      <Paragraph>
        Mi in nulla posuere sollicitudin aliquam ultrices. Consectetur libero id faucibus nisl
        tincidunt eget nullam non. Imperdiet nulla malesuada pellentesque elit eget. Est ante in
        nibh mauris cursus mattis molestie. Vitae proin sagittis nisl rhoncus mattis rhoncus urna
        neque viverra. Phasellus vestibulum lorem sed risus ultricies tristique. Dui vivamus arcu
        felis bibendum ut.
      </Paragraph>
    </>
  );
}
