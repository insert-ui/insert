"use client";

import { type JSX, type Ref, useContext, useId, useCallback } from "react";
import { useObjectRef } from "react-aria/useObjectRef";
import { CodeBlockHeader, type CodeBlockHeaderProps } from "../code-block/code-block-header.tsx";
import { SetHeaderId } from "./editable-code-block-wrapper.tsx";

export type EditableCodeBlockHeaderProps = CodeBlockHeaderProps;

function useHeaderRef(ref: Ref<HTMLElement> | undefined, id: string) {
  const setHeaderId = useContext(SetHeaderId);
  const forwardedRef = useObjectRef(ref);

  return useCallback(
    (node: HTMLElement | null) => {
      forwardedRef.current = node;
      setHeaderId?.(node ? id : undefined);
    },
    [forwardedRef, id, setHeaderId],
  );
}

export function EditableCodeBlockHeader(props: EditableCodeBlockHeaderProps): JSX.Element {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  const headerRef = useHeaderRef(props.ref, id);

  return (
    <CodeBlockHeader
      borderBottomColor="colorBorderInverseWeakest"
      borderBottomStyle="solid"
      borderBottomWidth="borderWidth30"
      element="EDITABLE_CODE_BLOCK_HEADER"
      {...props}
      id={id}
      ref={headerRef}
    />
  );
}
