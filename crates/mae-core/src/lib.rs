mod editing;
use serde::{Deserialize, Serialize};
use serde_yaml_ng::{self as yaml, Value};
use std::{
    collections::HashSet,
    fs,
    path::{Path, PathBuf},
};

#[derive(Serialize)]
pub struct Project {
    pub title: String,
    pub header: String,
    pub tree: Vec<Node>,
    pub raw: Vec<Node>,
    pub issues: Vec<String>,
    #[serde(skip)]
    root: PathBuf,
    #[serde(skip)]
    files: HashSet<String>,
}
#[derive(Serialize)]
pub struct Node {
    pub name: String,
    pub path: String,
    pub children: Option<Vec<Node>>,
}
#[derive(Deserialize)]
struct Index {
    title: Option<String>,
    contents: Vec<String>,
}

fn valid(name: &str) -> bool {
    let stem = name.split('.').next().unwrap().trim().to_uppercase();
    !name.is_empty()
        && !name.ends_with(['.', ' '])
        && !name.contains(['/', '\\', ':', '*', '?', '"', '<', '>', '|'])
        && !name.chars().any(char::is_control)
        && !matches!(stem.as_str(), "CON" | "PRN" | "AUX" | "NUL")
        && !(stem.len() == 4
            && (stem.starts_with("COM") || stem.starts_with("LPT"))
            && stem.ends_with(|c: char| c.is_ascii_digit()))
}
fn checked(root: &Path, path: &str) -> Result<PathBuf, String> {
    let mut p = root.to_owned();
    for part in path.split('/') {
        if !valid(part) {
            return Err(format!("Nombre no válido en {path}"));
        }
        p.push(part);
        let m = p.symlink_metadata().map_err(|e| format!("{path} · {e}"))?;
        if m.is_symlink() || !(m.is_dir() || m.is_file()) {
            return Err(format!("Ruta no admitida · {path}"));
        }
    }
    let full = p.canonicalize().map_err(|e| format!("{path} · {e}"))?;
    if !full.starts_with(root) {
        return Err(format!("Fuera del proyecto · {path}"));
    }
    Ok(full)
}
fn read(root: &Path, path: &str) -> Result<String, String> {
    fs::read_to_string(checked(root, path)?).map_err(|e| format!("{path} · {e}"))
}
pub fn create(parent: &Path, name: &str) -> Result<Project, String> {
    let name = name.trim();
    if !valid(name) {
        return Err("Elige otro nombre de carpeta".into());
    }
    let dir = parent.join(name);
    fs::create_dir(&dir).map_err(|e| format!("No se pudo crear {name} · {e}"))?;
    let init = || -> std::io::Result<()> {
        for sub in [
            "document",
            "raw",
            "resources",
            "resources/images",
            "resources/bibliography",
            "resources/csl",
            "resources/templates",
            "profiles",
            "output",
        ] {
            fs::create_dir(dir.join(sub))?
        }
        fs::write(dir.join("document/index.yaml"), "contents: []\n")?;
        fs::write(
            dir.join("header.yaml"),
            format!(
                "---\ntitle: '{}'\nlang: es-ES\n...\n",
                name.replace('\'', "''")
            ),
        )
    };
    init().map_err(|e| format!("Creación incompleta en {} · {e}", dir.display()))?;
    open(&dir)
}
pub fn open(dir: &Path) -> Result<Project, String> {
    let root = dir.canonicalize().map_err(|e| e.to_string())?;
    let header = read(&root, "header.yaml")?;
    let meta: yaml::Mapping = yaml::from_str(&header).map_err(|e| format!("header.yaml · {e}"))?;
    let mut p = Project {
        title: meta
            .get("title")
            .and_then(Value::as_str)
            .unwrap_or("Sin título")
            .into(),
        header,
        root,
        tree: vec![],
        raw: vec![],
        issues: vec![],
        files: HashSet::new(),
    };
    for key in ["bibliography", "csl"] {
        if let Some(value) = meta.get(key) {
            for resource in value
                .as_sequence()
                .map(Vec::as_slice)
                .unwrap_or(std::slice::from_ref(value))
            {
                match resource.as_str() {
                    Some(path) if checked(&p.root, path).is_ok_and(|f| f.is_file()) => (),
                    _ => p.issues.push(format!(
                        "header.yaml · Recurso {key} no válido o ausente · {resource:?}"
                    )),
                }
            }
        }
    }
    p.tree = p.section("document", 0).children.unwrap();
    if let Err(e) = p.scan_raw() {
        p.issues.push(e);
    }
    Ok(p)
}
impl Project {
    pub fn text(&self, path: &str) -> Result<String, String> {
        if !self.files.contains(path) && !self.raw.iter().any(|n| n.path == path) {
            return Err("Fragmento fuera del índice".into());
        }
        read(&self.root, path)
    }
    fn section(&mut self, path: &str, depth: usize) -> Node {
        let mut node = Node {
            name: path.rsplit('/').next().unwrap().into(),
            path: path.into(),
            children: Some(vec![]),
        };
        let index = format!("{path}/index.yaml");
        if depth > 64 {
            self.issues.push(format!("Demasiados niveles · {path}"));
            return node;
        }
        let parsed = read(&self.root, &index)
            .and_then(|s| yaml::from_str::<Index>(&s).map_err(|e| format!("{index} · {e}")));
        let data = match parsed {
            Ok(d) => d,
            Err(e) => {
                self.issues.push(e);
                return node;
            }
        };
        if depth > 0 {
            if let Some(title) = data
                .title
                .filter(|s| !s.trim().is_empty() && !s.contains(['\n', '\r']))
            {
                node.name = title
            } else {
                self.issues
                    .push(format!("Falta un título válido · {index}"))
            }
        }
        let mut seen = HashSet::new();
        for entry in data.contents {
            let child = entry.strip_suffix('/').unwrap_or(&entry);
            let rel = format!("{path}/{child}");
            if !valid(child) || !seen.insert(child.to_lowercase()) {
                self.issues
                    .push(format!("Entrada inválida o repetida · {rel}"));
                continue;
            }
            let item = match checked(&self.root, &rel) {
                Ok(d) if entry.ends_with('/') && d.is_dir() => self.section(&rel, depth + 1),
                Ok(f) if entry.ends_with(".md") && f.is_file() => {
                    self.files.insert(rel.clone());
                    Node {
                        name: child.trim_end_matches(".md").into(),
                        path: rel,
                        children: None,
                    }
                }
                _ => {
                    self.issues
                        .push(format!("Falta el elemento o su tipo es incorrecto · {rel}"));
                    continue;
                }
            };
            node.children.as_mut().unwrap().push(item);
        }
        match fs::read_dir(self.root.join(path)) {
            Ok(entries) => {
                for item in entries.flatten() {
                    let n = item.file_name().to_string_lossy().into_owned();
                    if !seen.contains(&n.to_lowercase())
                        && (n.ends_with(".md") || item.file_type().is_ok_and(|f| f.is_dir()))
                    {
                        self.issues.push(format!("Sin indexar · {path}/{n}"))
                    }
                }
            }
            Err(e) => self.issues.push(format!("{path} · {e}")),
        }
        node
    }
}

impl Project {
    pub fn image(&self, path: &str) -> Result<Vec<u8>, String> {
        if !path.starts_with("resources/images/")
            || ![".png", ".jpg", ".jpeg", ".webp"]
                .iter()
                .any(|e| path.to_lowercase().ends_with(e))
        {
            return Err("Imagen no admitida".into());
        }
        fs::read(checked(&self.root, path)?).map_err(|e| e.to_string())
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    fn assemble(p: &Project, nodes: &[Node], level: usize, out: &mut Vec<String>) {
        for n in nodes {
            if let Some(children) = &n.children {
                out.push(format!("{} {}", "#".repeat(level), n.name));
                assemble(p, children, level + 1, out)
            } else {
                out.push(p.text(&n.path).unwrap().trim_matches(['\r', '\n']).into())
            }
        }
    }
    #[test]
    fn monotutor() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../../examples/monotutor");
        let p = open(&root).unwrap();
        assert!(p.issues.is_empty(), "{:?}", p.issues);
        assert_eq!((p.tree.len(), p.files.len()), (9, 65));
        let mut parts = vec![p.header.trim_end().into()];
        assemble(&p, &p.tree, 1, &mut parts);
        assert_eq!(parts.len(), 134);
        assert_eq!(
            parts.join("\n\n").replace("\r\n", "\n") + "\n",
            fs::read_to_string(root.join("output/guia.md"))
                .unwrap()
                .replace("\r\n", "\n")
        );
        assert!(p.image("resources/images/01_camino_cargas.png").is_ok());
        assert!(p.text("header.yaml").is_err());
    }
    #[test]
    fn empty_and_collision() {
        let d = tempfile::tempdir().unwrap();
        let p = create(d.path(), "L'été").unwrap();
        assert_eq!(p.title, "L'été");
        assert!(p.tree.is_empty() && p.issues.is_empty());
        assert!(create(d.path(), "L'été").is_err());
        assert!(create(d.path(), "../x").is_err());
    }
    #[test]
    fn broken_branch() {
        let d = tempfile::tempdir().unwrap();
        let root = create(d.path(), "Prueba").unwrap().root;
        let doc = root.join("document");
        fs::create_dir(doc.join("mal")).unwrap();
        fs::write(doc.join("mal/index.yaml"), "[").unwrap();
        fs::write(
            doc.join("index.yaml"),
            "contents: [mal/, a.md, a.md, ../, falta.md]",
        )
        .unwrap();
        fs::write(doc.join("a.md"), "hola").unwrap();
        fs::write(doc.join("otro.md"), "libre").unwrap();
        let p = open(&root).unwrap();
        assert_eq!(p.issues.len(), 5);
        assert_eq!(p.text("document/a.md").unwrap(), "hola");
        assert_eq!(fs::read_to_string(doc.join("mal/index.yaml")).unwrap(), "[");
    }

    #[test]
    fn metadata_errors() {
        let d = tempfile::tempdir().unwrap();
        let p = create(d.path(), "Cabecera").unwrap();
        let header = p.root.join("header.yaml");
        fs::write(&header, "title: A\ntitle: B").unwrap();
        assert!(open(&p.root).is_err());
        fs::write(
            &header,
            "bibliography: [falta.bib, ../otro.bib]\ncsl: estilo.csl",
        )
        .unwrap();
        assert_eq!(open(&p.root).unwrap().issues.len(), 3);
    }
    #[cfg(unix)]
    #[test]
    fn external_symlink() {
        let d = tempfile::tempdir().unwrap();
        let p = create(d.path(), "Enlaces").unwrap();
        let doc = p.root.join("document");
        fs::write(d.path().join("fuera.md"), "privado").unwrap();
        std::os::unix::fs::symlink(d.path().join("fuera.md"), doc.join("enlace.md")).unwrap();
        fs::write(doc.join("index.yaml"), "contents: [enlace.md]").unwrap();
        let result = open(&p.root).unwrap();
        assert_eq!(result.issues.len(), 1);
        assert!(result.text("document/enlace.md").is_err());
    }
}
