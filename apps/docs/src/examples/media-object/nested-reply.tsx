import { MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";

export default function NestedReply() {
  return (
    <MediaObject dir="rtl" lang="ar" maxWidth="size30">
      <MediaFigure spacing="space40">سارة</MediaFigure>
      <MediaBody>
        ما عنوان البريد الإلكتروني؟
        <MediaObject marginTop="space40">
          <MediaFigure spacing="space20">علي</MediaFigure>
          <MediaBody>
            <bdi>customer-support-team@international.example.com</bdi>
          </MediaBody>
        </MediaObject>
      </MediaBody>
    </MediaObject>
  );
}
