import type * as React from "react";

const parts =
  /(\/\/.*|\/\*.*?\*\/|<!--.*?-->|^\s*#(?!\w{3,8}["';]).*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b(?:import|export|from|const|function|return|default|if|async|await)\b|@import)/g;

/** Enough colour to find your way in a short example. */
export function renderLine(line: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const match of line.matchAll(parts)) {
    const [text, comment, string] = match;
    out.push(line.slice(at, match.index));
    out.push(
      <span
        key={match.index}
        className={comment ? "text-muted-foreground" : string ? "text-info-text" : "font-semibold"}
      >
        {text}
      </span>,
    );
    at = match.index + text.length;
  }
  return out.length ? [...out, line.slice(at)] : line;
}
