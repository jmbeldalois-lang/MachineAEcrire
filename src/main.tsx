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
function App() {
  const [p, setP] = useState<Project>(),
    [item, select] = useState<Item>(),
    [body, setBody] = useState(""),
    [source, setSource] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [creating, create] = useState(false),
    [name, setName] = useState(""),
    [issues, show] = useState(false);
  const files = leaves(p?.tree ?? []),
    pos = files.findIndex((n) => n.path === item?.path);
  async function choose(name: string | null) {
    setBusy(true);
    setError("");
    try {
      const next = await invoke<Project | null>("choose", { name });
      if (next) {
        setP(next);
        select(leaves(next.tree)[0]);
        create(false);
        show(!!next.issues.length);
        setName("");
        setSource(false);
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    let current = true;
    setBody("");
    if (item)
      invoke<string>("fragment", { path: item.path })
        .then((s) => {
          if (current) setBody(s);
        })
        .catch((e) => {
          if (current) setError(String(e));
        });
    document.querySelector("article")?.scrollTo(0, 0);
    return () => {
      current = false;
    };
  }, [item]);
  function go(n?: Item) {
    select(n);
    show(false);
    setError("");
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
          className={item === n ? "active" : ""}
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
      <button
        disabled={busy}
        onClick={() => {
          setError("");
          create(true);
        }}
      >
        <Plus />
        Nuevo proyecto
      </button>
      <button className="primary" disabled={busy} onClick={() => choose(null)}>
        <FolderOpen />
        Abrir proyecto
      </button>
    </>
  );
  return (
    <>
      <header>
        <Feather />
        <strong>Machine à Écrire</strong>
        {p && actions}
      </header>
      {error && <div role="alert">{error}</div>}
      {creating && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            choose(name.trim());
          }}
        >
          <h2>Nuevo proyecto</h2>
          <label>
            Nombre del proyecto
            <input
              autoFocus
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <p>
            Se creará una carpeta nueva con este nombre dentro de la ubicación
            que elijas.
          </p>
          <button disabled={busy} type="button" onClick={() => create(false)}>
            Cancelar
          </button>
          <button disabled={busy || !name.trim()} className="primary">
            Elegir ubicación…
          </button>
        </form>
      )}
      {!p ? (
        !creating && (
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
        <main hidden={creating}>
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
              {item && !issues && (
                <button onClick={() => setSource(!source)}>
                  {source ? "Vista de lectura" : "Ver Markdown"}
                </button>
              )}
            </nav>
            <article key={String(issues)}>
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
                    <p>
                      Documento vacío. Añade textos y actualiza
                      document/index.yaml para empezar.
                    </p>
                  )}
                  <h2>header.yaml</h2>
                  <pre>{p.header}</pre>
                </>
              ) : (
                <>
                  <h1>{item.name.replaceAll("-", " ")}</h1>
                  {source ? (
                    <pre>{body}</pre>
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
              Solo lectura{" "}
              {item && (
                <>
                  {" "}
                  · {pos + 1} de {files.length}
                  <button
                    disabled={pos <= 0}
                    onClick={() => go(files[pos - 1])}
                  >
                    ← Anterior
                  </button>
                  <button
                    disabled={pos === files.length - 1}
                    onClick={() => go(files[pos + 1])}
                  >
                    Siguiente →
                  </button>
                </>
              )}
            </footer>
          </div>
        </main>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
