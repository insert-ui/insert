import type { ReactNode } from "react";
import { refractor } from "refractor/core";
import bash from "refractor/bash";
import c from "refractor/c";
import csharp from "refractor/csharp";
import go from "refractor/go";
import groovy from "refractor/groovy";
import java from "refractor/java";
import javascript from "refractor/javascript";
import json from "refractor/json";
import jsx from "refractor/jsx";
import php from "refractor/php";
import python from "refractor/python";
import ruby from "refractor/ruby";
import shell from "refractor/shell-session";

const languages = {
  bash,
  c,
  csharp,
  go,
  groovy,
  java,
  javascript,
  json,
  jsx,
  php,
  python,
  ruby,
  shell,
};

export type Language = keyof typeof languages;

type Nodes = ReturnType<typeof refractor.highlight>["children"];

export function highlight(code: string, language: Language): Array<Array<ReactNode>> {
  const grammar = languages[language];
  refractor.register(grammar);
  let line: Array<ReactNode> = [];
  const lines = [line];

  function append(nodes: Nodes, className?: string) {
    for (const node of nodes) {
      if (node.type === "element") {
        const classes = node.properties.className;
        append(node.children, Array.isArray(classes) ? classes.join(" ") : className);
      } else if (node.type === "text") {
        for (const [index, text] of node.value.split("\n").entries()) {
          if (index > 0) {
            line = [];
            lines.push(line);
          }

          if (text) {
            line.push(
              className ? (
                <span className={className} key={line.length}>
                  {text}
                </span>
              ) : (
                text
              ),
            );
          }
        }
      }
    }
  }

  append(refractor.highlight(code, grammar.displayName).children);

  return lines;
}
