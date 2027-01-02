"use client";

import IconCloudUpload from "@tabler/icons-react/icons/IconCloudUpload";
import { type DragEvent, type DragEventHandler, useContext, useState } from "react";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { FileUploaderContext } from "./file-uploader.tsx";

type DragHandlers = Pick<
  BoxProps<"label">,
  "onDragStart" | "onDragEnd" | "onDragEnter" | "onDragLeave" | "onDragOver" | "onDrop"
>;

export type FileUploaderDropzoneProps = Omit<
  BoxProps<"input">,
  | keyof DragHandlers
  | "accept"
  | "as"
  | "disabled"
  | "id"
  | "name"
  | "required"
  | "type"
  | "value"
  | "defaultValue"
  | "onChange"
> &
  DragHandlers & {
    acceptedMimeTypes: ReadonlyArray<string>;
    element?: string;
    onInputChange?: BoxProps<"input">["onChange"];
  };

const Input = /* @__PURE__ */ styled(Box<"input">, {
  base: { height: "[100%]", inset: "0", opacity: 0, position: "absolute", width: "[100%]" },
});

const Zone = /* @__PURE__ */ styled(Box<"label">, {
  base: {
    _focusWithin: { boxShadow: "shadowFocus", outline: "2px solid transparent" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    borderRadius: "borderRadius30",
    borderWidth: "borderWidth10",
    display: { base: "flex" },
    flexDirection: "column",
    justifyContent: "center",
    marginTop: "space40",
    minHeight: "size20",
    padding: "space50",
    position: "relative",
    rowGap: "space20",
    textAlign: "center",
  },
});

export function FileUploaderDropzone({
  acceptedMimeTypes,
  "aria-describedby": description,
  children,
  className,
  element = "FILE_UPLOADER_DROPZONE",
  hidden,
  onDragEnd,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDragStart,
  onDrop,
  onInputChange,
  style,
  ...props
}: FileUploaderDropzoneProps) {
  const { disabled, id, name, required } = useContext(FileUploaderContext);
  const [dragging, setDragging] = useState(false);
  const canDrop = !disabled && Boolean(onDrop);
  const showDrop = dragging && canDrop;
  const [styles, input] = splitCssProps(props);

  function drag(
    event: DragEvent<HTMLLabelElement>,
    handler: DragEventHandler<HTMLLabelElement> | undefined,
    active: boolean,
  ) {
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = canDrop ? "copy" : "none";
    setDragging(active);

    if (!disabled) {
      handler?.(event);
    }
  }

  return (
    <Zone
      _hover={
        disabled || dragging
          ? undefined
          : {
              backgroundColor: "colorBackgroundPrimaryWeakest",
              borderColor: "colorBorderPrimaryStrong",
            }
      }
      as="label"
      backgroundColor={
        disabled
          ? "colorBackground"
          : showDrop
            ? "colorBackgroundPrimaryWeakest"
            : "colorBackgroundWeak"
      }
      borderColor={
        disabled ? "colorBorderWeaker" : showDrop ? "colorBorderPrimaryStrong" : "colorBorderStrong"
      }
      borderStyle={disabled ? "solid" : "dashed"}
      className={className}
      color={disabled ? "colorTextWeaker" : "colorText"}
      data-insert-input-state=""
      data-paste-element={element}
      hidden={hidden}
      htmlFor={id}
      onDragEnd={disabled ? undefined : onDragEnd}
      onDragEnter={(event) => drag(event, onDragEnter, true)}
      onDragLeave={(event) => drag(event, onDragLeave, false)}
      onDragOver={(event) => drag(event, onDragOver, true)}
      onDragStart={disabled ? undefined : onDragStart}
      onDrop={(event) => drag(event, onDrop, false)}
      style={style}
      {...styles}
    >
      <Box
        as="span"
        backgroundColor={disabled ? "colorBackgroundStrong" : "colorBackgroundBody"}
        borderRadius="borderRadiusCircle"
        padding="space30"
      >
        <Icon
          color={disabled ? "colorTextWeaker" : "colorTextIcon"}
          decorative
          icon={IconCloudUpload}
          size="sizeIcon60"
        />
      </Box>
      {children}
      <Input
        as="input"
        {...input}
        accept={acceptedMimeTypes.join(",")}
        aria-describedby={[
          description,
          id + "-error-text",
          id + "-help-text",
          id + "-dropzone-text",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-labelledby={input["aria-labelledby"] ?? id + "-label"}
        cursor={disabled ? "not-allowed" : "pointer"}
        disabled={disabled}
        id={id}
        name={name}
        onChange={onInputChange}
        required={required}
        type="file"
      />
    </Zone>
  );
}
