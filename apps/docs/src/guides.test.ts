import { expect, test } from "bun:test";
import { collectGuides } from "./guides.ts";

test("guide URLs use folder names and navigation follows the titles", () => {
  const source = "# Date picker\n\nChoose a date.";

  const files = {
    "components/alert/alert.mdx": "# Warning",
    "components/date-picker/date-picker.mdx": source,
  };

  expect(collectGuides(files)).toEqual([
    { slug: "date-picker", source, title: "Date picker" },
    { slug: "alert", source: "# Warning", title: "Warning" },
  ]);
});
