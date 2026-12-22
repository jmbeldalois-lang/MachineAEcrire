import { useEffect, useRef } from "react";
import { EditorView, minimalSetup } from "codemirror";
import { markdown } from "@codemirror/lang-markdown";
import { EditorState } from "@codemirror/state";
import { invoke } from "@tauri-apps/api/core";

// One writer per open fragment. Edits arriving during a save form the next snapshot.
export class Buffer {
  timer?: number;
  running?: Promise<void>;
  text: string;
  failure = "";
  constructor(
    readonly path: string,
    public original: string,
    private update: () => void,
  ) {
    this.text = original;
  }
  get dirty() {
    return this.original !== this.text;
  }
  change = (value: string) => {
    this.text = value;
    clearTimeout(this.timer);
    if (!this.failure)
      this.timer = window.setTimeout(() => this.flush().catch(() => {}), 850);
    this.update();
  };
  flush = (): Promise<void> => {
    clearTimeout(this.timer);
    if (this.running) return this.running;
    if (!this.dirty) {
      this.failure = "";
      this.update();
      return Promise.resolve();
    }
    this.failure = "";
    this.running = this.write()
      .catch((e) => {
        this.failure = String(e);
        throw e;
      })
      .finally(() => {
        this.running = undefined;
        this.update();
      });
    this.update();
    return this.running;
  };
  private async write() {
    while (this.dirty) {
      const text = this.text;
      await invoke("save", { path: this.path, original: this.original, text });
      this.original = text;
    }
  }
}

export function Editor({ buffer }: { buffer: Buffer }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const separator = buffer.text.includes("\r\n") ? "\r\n" : "\n";
    const view = new EditorView({
      parent: host.current!,
      doc: buffer.text,
      extensions: [
        minimalSetup,
        markdown(),
        EditorState.lineSeparator.of(separator),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({
          "aria-label": "Editor Markdown",
          spellcheck: "true",
        }),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) buffer.change(u.state.sliceDoc());
        }),
      ],
    });
    view.focus();
    return () => view.destroy();
  }, [buffer]);
  return <div ref={host} className="editor" />;
}
