import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { invoke } from "@tauri-apps/api/core";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import math from "remark-math";
import katex from "rehype-katex";
import {
  BookOpen,
  FolderOpen,
  Plus,
  FileText,
  ChevronRight,
  Feather,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import "katex/dist/katex.min.css";
import "./style.css";

type Item = { name: string; path: string; children: Item[] | null };
type Project = {
  title: string;
  header: string;
  issues: string[];
  tree: Item[];
  raw: Item[];
};
function leaves(tree: Item[]): Item[] {
  return tree.flatMap((n) => (n.children ? leaves(n.children) : [n]));
}
function Picture({ path, alt }: { path: string; alt?: string }) {
  const [url, set] = useState("");
  useEffect(() => {
    let active = true,
      reader = new FileReader();
    reader.onload = () => {
      if (active) set(String(reader.result));
    };
    Promise.resolve()
      .then(() => invoke<ArrayBuffer>("image", { path: decodeURI(path) }))
      .then((data) =>
        reader.readAsDataURL(
          new Blob([data], { type: "image/" + path.split(".").pop() }),
        ),
      )
      .catch(() => set(""));
    return () => {
      active = false;
    };
  }, [path]);
  return url ? <img src={url} alt={alt} /> : <i>Imagen · {alt || path}</i>;
}
import { useRef, useReducer } from "react";
import { isTauri } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Editor, Buffer } from "./editor";
import { Save, PanelRight, PenLine, Trash2 } from "lucide-react";

type Action =
  | "Nuevo proyecto"
  | "Nuevo texto"
  | "Guardar copia"
  | "Renombrar"
  | "Enviar a la papelera";
type Result = { raw: Item[]; path: string | null };
function App() {
  const [p, setP] = useState<Project>(),
    [item, select] = useState<Item>(),
    [editing, edit] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [action, setAction] = useState<Action>(),
    [name, setName] = useState(""),
    [issues, show] = useState(false),
    [panel, toggle] = useState(true);
  const [, update] = useReducer((x) => x + 1, 0);
  const current = useRef<Buffer | null>(null),
    locked = useRef(false);
  const b = current.current;
  const raw = !!item?.path.startsWith("raw/");
  const files = leaves(p?.tree ?? []),
    list = raw ? p!.raw : files,
    pos = list.findIndex((n) => n.path === item?.path);
  const body = b?.text ?? "";
  const status = b?.running
    ? "Guardando…"
    : b?.failure
      ? "Error al guardar"
      : b?.dirty
        ? "Pendiente"
        : b
          ? "Guardado"
          : "Solo lectura";

  // Serialize navigation and project changes, including native window closure.
  async function run(task: () => Promise<void>, flush = true) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    setError("");
    try {
      if (flush) await current.current?.flush();
      await task();
    } catch (e) {
      if (!current.current?.failure) setError(String(e));
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!locked.current) current.current?.flush().catch(() => {});
      }
    }
    window.addEventListener("keydown", shortcut);
    const listener = isTauri()
      ? getCurrentWindow().onCloseRequested((event) => {
          event.preventDefault();
          void run(() => getCurrentWindow().destroy());
        })
      : undefined;
    return () => {
      window.removeEventListener("keydown", shortcut);
      void listener?.then((f) => f());
    };
  }, []);
  function prompt(a: Action) {
    setName(a === "Renombrar" ? (item?.name ?? "") : "");
    setAction(a);
    setError("");
  }
  function load(n: Item | undefined, text: string, write = false) {
    current.current = n ? new Buffer(n.path, text, update) : null;
    select(n);
    edit(write);
    show(false);
    setAction(undefined);
    setError("");
  }
  async function choose(name: string | null) {
    const next = await invoke<Project | null>("choose", { name });
    if (!next) return;
    setP(next);
    load(undefined, "");
    toggle(true);
    const first = leaves(next.tree)[0] ?? next.raw[0];
    if (first)
      load(first, await invoke<string>("fragment", { path: first.path }));
    show(!!next.issues.length);
  }
  function go(n?: Item) {
    void run(async () =>
      load(n, n ? await invoke<string>("fragment", { path: n.path }) : ""),
    );
  }
  async function submit() {
    if (action === "Nuevo proyecto") return choose(name.trim());
    if (!p) return;
    const copy = action === "Guardar copia";
    const content = copy ? body : "";
    const moving = action === "Renombrar" || action === "Enviar a la papelera";
    const result = moving
      ? await invoke<Result>("move_draft", {
          path: b!.path,
          original: b!.original,
          name: action === "Renombrar" ? name : null,
        })
      : await invoke<Result>("draft", { name, text: content });
    setP({ ...p, raw: result.raw });
    const next = result.raw.find((n) => n.path === result.path);
    load(next, moving ? body : content, true);
    toggle(true);
  }
  function tree(nodes: Item[]) {
    return nodes.map((n) =>
      n.children ? (
        <details key={n.path} open={item?.path.startsWith(n.path + "/")}>
          <summary>
            <ChevronRight />
            {n.name}
          </summary>
          {tree(n.children)}
        </details>
      ) : (
        <button
          key={n.path}
          className={item?.path === n.path ? "active" : ""}
          onClick={() => go(n)}
        >
          <FileText />
          {n.name}
        </button>
      ),
    );
  }
  const actions = (
    <>
      <button onClick={() => prompt("Nuevo proyecto")}>
        <Plus />
        Nuevo proyecto
      </button>
      <button className="primary" onClick={() => run(() => choose(null))}>
        <FolderOpen />
        Abrir proyecto
      </button>
    </>
  );
  const trash = action === "Enviar a la papelera";
  return (
    <div className="shell" inert={busy}>
      <header>
        <Feather />
        <strong>Machine à Écrire</strong>
        {p && !action && actions}
      </header>
      {error && <div role="alert">{error}</div>}
      {b?.failure && action !== "Guardar copia" && (
        <div role="alert">
          {b.failure} · El texto sigue en memoria.
          <button onClick={() => b.flush().catch(() => {})}>Reintentar</button>
          <button onClick={() => prompt("Guardar copia")}>Guardar copia</button>
        </div>
      )}
      {action && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void run(submit, action !== "Guardar copia");
          }}
        >
          <h2>{action}</h2>
          {trash ? (
            <p>«{item?.name}» se conservará en .machine-a-ecrire/trash/.</p>
          ) : (
            <label>
              {action === "Nuevo proyecto"
                ? "Nombre del proyecto"
                : "Nombre del texto"}
              <input
                autoFocus
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}
          {!trash && (
            <p>
              {action === "Nuevo proyecto"
                ? "Elige la carpeta que contendrá el nuevo proyecto."
                : "El texto se guardará en raw/ y quedará fuera del documento."}
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setAction(undefined);
              setError("");
            }}
          >
            Cancelar
          </button>
          <button className="primary" disabled={!trash && !name.trim()}>
            {action === "Nuevo proyecto" ? "Elegir ubicación…" : action}
          </button>
        </form>
      )}
      {!p ? (
        !action && (
          <section>
            <BookOpen size={44} />
            <h1>Tu espacio de escritura</h1>
            <p>
              Abre la carpeta que contiene header.yaml o crea un proyecto vacío.
            </p>
            {actions}
          </section>
        )
      ) : (
        <main hidden={!!action} className={panel ? "with-raw" : ""}>
          <aside>
            <h2>{p.title}</h2>
            <button onClick={() => go()}>
              <FileText />
              Cabecera YAML
            </button>
            <h4>Documento · {files.length} textos</h4>
            {tree(p.tree)}
          </aside>
          <div className="reader">
            <nav>
              <button onClick={() => show(!issues)}>
                {p.issues.length ? <AlertTriangle /> : <CheckCircle2 />}
                {p.issues.length
                  ? p.issues.length + " incidencias"
                  : "Sin incidencias"}
              </button>
              {b && !issues && (
                <>
                  <button onClick={() => edit(!editing)}>
                    {editing ? <BookOpen /> : <PenLine />}
                    {editing ? "Lectura" : "Editar Markdown"}
                  </button>
                  <button
                    title="Guardar (Ctrl+S)"
                    onClick={() => b.flush().catch(() => {})}
                  >
                    <Save />
                    Guardar
                  </button>
                </>
              )}
              <button
                title="Textos libres"
                aria-label="Textos libres"
                aria-pressed={panel}
                onClick={() => toggle(!panel)}
              >
                <PanelRight />
              </button>
            </nav>
            <article key={String(issues) + (item?.path ?? "") + editing}>
              {issues ? (
                <>
                  <h2>Validación del proyecto</h2>
                  {p.issues.map((s, i) => (
                    <p key={i}>{s}</p>
                  ))}
                  <p>
                    {files.length} fragmentos indexados. Vuelve a abrir la
                    carpeta para validar cambios externos.
                  </p>
                  <button onClick={() => show(false)}>Volver</button>
                </>
              ) : !item ? (
                <>
                  {!files.length && (
                    <button
                      className="primary"
                      onClick={() => prompt("Nuevo texto")}
                    >
                      Crear texto libre
                    </button>
                  )}
                  <h2>header.yaml</h2>
                  <pre>{p.header}</pre>
                </>
              ) : (
                <>
                  <h1>{item.name.replaceAll("-", " ")}</h1>
                  {editing && b ? (
                    <Editor buffer={b} />
                  ) : (
                    <Markdown
                      remarkPlugins={[gfm, math]}
                      rehypePlugins={[katex]}
                      components={{
                        img: ({ src, alt }) => (
                          <Picture
                            key={String(src)}
                            path={String(src)}
                            alt={alt}
                          />
                        ),
                        a: ({ children }) => <u>{children}</u>,
                      }}
                    >
                      {body}
                    </Markdown>
                  )}
                </>
              )}
            </article>
            <footer>
              <span role="status">{status}</span>
              {b && (
                <>
                  <span>{body.match(/\S+/g)?.length ?? 0} palabras</span>
                  <button disabled={pos <= 0} onClick={() => go(list[pos - 1])}>
                    ← Anterior
                  </button>
                  <button
                    disabled={pos === list.length - 1}
                    onClick={() => go(list[pos + 1])}
                  >
                    Siguiente →
                  </button>
                </>
              )}
            </footer>
          </div>
          {panel && (
            <aside className="raw">
              <h4>Textos libres · {p.raw.length}</h4>
              <button className="primary" onClick={() => prompt("Nuevo texto")}>
                <Plus />
                Nuevo texto
              </button>
              {!p.raw.length && (
                <p>Escribe aquí tus ideas antes de asignarlas a un apartado.</p>
              )}
              {tree(p.raw)}
              {raw && (
                <div className="tools">
                  <button onClick={() => prompt("Renombrar")}>
                    <PenLine />
                    Renombrar
                  </button>
                  <button onClick={() => prompt("Enviar a la papelera")}>
                    <Trash2 />
                    Papelera
                  </button>
                </div>
              )}
            </aside>
          )}
        </main>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
