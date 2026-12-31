import { Check, Command, FileDown, FileText, Link } from "lucide-react";
import * as React from "react";
import { createTheme, type Recipe, toCode } from "../theme/index";

interface FileHandle {
  name: string;
  createWritable(): Promise<{ write(text: string): Promise<void>; close(): Promise<void> }>;
}

type Picker = (options: {
  suggestedName: string;
  types: { description: string; accept: Record<string, string[]> }[];
}) => Promise<FileHandle>;

/** Not every browser lets a page write to a file that someone picked. */
const picker = () => (window as { showSaveFilePicker?: Picker }).showSaveFilePicker;

/** A CSS file on this computer that follows the theme while it is being made. */
export function useFile(recipe: Recipe) {
  const [file, setFile] = React.useState<{ handle: FileHandle; name: string }>();
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    if (!file) return;
    const timer = setTimeout(async () => {
      try {
        const stream = await file.handle.createWritable();
        // The name is in the file, and in `data-theme`. It stays what it was.
        await stream.write(createTheme({ ...recipe, name: file.name }));
        await stream.close();
        setFailed(false);
      } catch {
        setFailed(true);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [file, recipe]);

  return {
    name: file?.handle.name,
    failed,
    pick: async () => {
      try {
        const handle = await picker()?.({
          suggestedName: `${recipe.name}.css`,
          types: [{ description: "Theme", accept: { "text/css": [".css"] } }],
        });
        if (handle) setFile({ handle, name: recipe.name });
      } catch {
        // Closing the window without choosing is an answer too.
      }
    },
  };
}

interface TakeHomeProps {
  recipe: Recipe;
  file: ReturnType<typeof useFile>;
}

export function TakeHome({ recipe, file }: TakeHomeProps) {
  const [copied, setCopied] = React.useState<string>();
  const copy = async (what: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(what);
  };
  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(undefined), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const done = (what: string) => (copied === what ? <Check aria-label="Copied" /> : null);
  const path = `src/styles/${recipe.name}.css`;
  return (
    <div className="enqop-take">
      {typeof window !== "undefined" && picker() && (
        <button type="button" onClick={file.pick}>
          <FileDown />
          <b>{file.name ? `Saving to ${file.name}` : "Save to a file"}</b>
          <small>
            {file.name ? "Every change is written there" : "Pick it once. It then follows every change"}
          </small>
          {file.name ? <Check aria-hidden="true" /> : null}
        </button>
      )}
      <button type="button" onClick={() => copy("css", createTheme(recipe))}>
        <FileText />
        <b>Copy the CSS</b>
        <small>A whole theme for {path}</small>
        {done("css")}
      </button>
      <button
        type="button"
        onClick={() => copy("command", `bun scripts/livery/cli theme ${toCode(recipe)} --out ${path}`)}
      >
        <Command />
        <b>Copy the command</b>
        <small>It writes the same file</small>
        {done("command")}
      </button>
      <button
        type="button"
        onClick={() => copy("link", `${location.href.replace(/#.*$/, "")}#theme=${toCode(recipe)}`)}
      >
        <Link />
        <b>Copy a link</b>
        <small>Opens this page in this theme</small>
        {done("link")}
      </button>
      <p>
        Then import the file after <code>components/styles/index.css</code> and write{" "}
        <code>data-theme="{recipe.name}"</code> on <code>&lt;html&gt;</code>.
      </p>
      <span role="status" className="enqop-hidden">
        {copied && "Copied"}
      </span>
    </div>
  );
}
