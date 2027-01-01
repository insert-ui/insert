import { Box, SiblingBox } from "@insert-ui/react";
import { useId, useState } from "react";

export default function ProfilePicture() {
  const id = useId();
  const help = useId();
  const [name, setName] = useState("");

  return (
    <>
      <Box as="label" display="block" htmlFor={id} marginBottom="space30">
        Profile picture
      </Box>
      <Box
        accept="image/*"
        aria-describedby={help}
        as="input"
        clipPath="inset(50%)"
        id={id}
        onChange={(event) => setName(event.target.files?.[0]?.name ?? "")}
        position="absolute"
        size="sizeSquare60"
        type="file"
      />
      <label htmlFor={id}>
        <SiblingBox
          _disabledSibling={{ opacity: 0.5 }}
          _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
          aria-hidden={false}
          as="span"
          border="1px solid currentColor"
          borderRadius="borderRadius20"
          padding="space30"
          type="file"
        >
          Upload a file
        </SiblingBox>
      </label>
      <Box marginTop="space30" overflowWrap="anywhere">
        {name || "No file selected"}
      </Box>
      <Box id={help}>Please upload an image.</Box>
    </>
  );
}
