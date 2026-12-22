use super::*;
use std::io::{ErrorKind, Write};
use tempfile::NamedTempFile;

fn message(e: std::io::Error) -> String {
    e.to_string()
}
fn prepare(dir: &Path, text: &str) -> Result<NamedTempFile, String> {
    let mut temp = NamedTempFile::new_in(dir).map_err(message)?;
    temp.write_all(text.as_bytes()).map_err(message)?;
    temp.as_file().sync_all().map_err(message)?;
    Ok(temp)
}
fn directory(root: &Path, part: &str) -> Result<PathBuf, String> {
    match fs::create_dir(root.join(part)) {
        Err(e) if e.kind() != ErrorKind::AlreadyExists => return Err(message(e)),
        _ => (),
    }
    let path = checked(root, part)?;
    if !path.is_dir() {
        return Err(format!("Se esperaba una carpeta · {part}"));
    }
    Ok(path)
}

impl Project {
    pub(super) fn scan_raw(&mut self) -> Result<(), String> {
        let mut nodes = vec![];
        if self.root.join("raw").try_exists().map_err(message)? {
            for entry in fs::read_dir(checked(&self.root, "raw")?).map_err(message)? {
                let file = entry.map_err(message)?;
                let name = file.file_name().to_string_lossy().into_owned();
                if let Some(title) = name.strip_suffix(".md") {
                    let path = format!("raw/{name}");
                    if checked(&self.root, &path).is_ok_and(|f| f.is_file()) {
                        nodes.push(Node {
                            name: title.into(),
                            path,
                            children: None,
                        })
                    } else {
                        self.issues.push(format!("Borrador no válido · {path}"))
                    }
                }
            }
        }
        nodes.sort_by_key(|n| n.name.to_lowercase());
        self.raw = nodes;
        Ok(())
    }
    fn unchanged(&self, path: &str, original: &str) -> Result<(), String> {
        if self.text(path)? != original {
            return Err("El archivo ha cambiado fuera de la aplicación. Guarda una copia para conservar ambas versiones.".into());
        }
        Ok(())
    }
    pub fn save(&self, path: &str, original: &str, text: &str) -> Result<(), String> {
        self.unchanged(path, original)?;
        if text == original {
            return Ok(());
        }
        let file = checked(&self.root, path)?;
        let permissions = file.metadata().map_err(message)?.permissions();
        if permissions.readonly() {
            return Err("Archivo de solo lectura".into());
        }
        let temp = prepare(file.parent().unwrap(), text)?;
        temp.as_file()
            .set_permissions(permissions)
            .map_err(message)?;
        // Recheck after the potentially slow write. Never truncate the original.
        self.unchanged(path, original)?;
        temp.persist(file).map_err(|e| message(e.error))?;
        Ok(())
    }
    pub fn draft(&mut self, name: &str, text: &str) -> Result<String, String> {
        let title = name
            .trim()
            .strip_suffix(".md")
            .unwrap_or(name.trim())
            .trim();
        if !valid(title) {
            return Err("Nombre de texto no válido".into());
        }
        let dir = directory(&self.root, "raw")?;
        self.scan_raw()?;
        if self
            .raw
            .iter()
            .any(|n| n.name.to_lowercase() == title.to_lowercase())
        {
            return Err("Ya hay un texto libre con ese nombre".into());
        }
        let filename = format!("{title}.md");
        prepare(&dir, text)?
            .persist_noclobber(dir.join(&filename))
            .map_err(|e| message(e.error))?;
        self.scan_raw()?;
        Ok(format!("raw/{filename}"))
    }
    pub fn move_draft(
        &mut self,
        path: &str,
        original: &str,
        name: Option<&str>,
    ) -> Result<Option<String>, String> {
        if !self.raw.iter().any(|n| n.path == path) {
            return Err("Selecciona un texto libre".into());
        }
        self.unchanged(path, original)?;
        let source = checked(&self.root, path)?;
        let destination = if let Some(title) = name {
            Some(self.draft(title, original)?)
        } else {
            let local = directory(&self.root, ".machine-a-ecrire")?;
            let trash = directory(&local, "trash")?;
            let folder = tempfile::Builder::new()
                .prefix("raw-")
                .tempdir_in(trash)
                .map_err(message)?
                .keep();
            prepare(&folder, original)?
                .persist_noclobber(folder.join(source.file_name().unwrap()))
                .map_err(|e| message(e.error))?;
            None
        };
        // If interrupted, keep both copies rather than risking a missing draft.
        self.unchanged(path, original)?;
        fs::remove_file(source).map_err(message)?;
        self.scan_raw()?;
        Ok(destination)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn roundtrip() {
        let dir = tempfile::tempdir().unwrap();
        let mut p = create(dir.path(), "Libro").unwrap();
        fs::remove_dir(p.root.join("raw")).unwrap();
        let path = p.draft("Día.md", "").unwrap();
        assert!(p.draft("día", "otro").is_err());
        assert!(p.draft("../otro", "").is_err());
        p.save(&path, "", "**Hola**\r\n").unwrap();
        let mut p = open(&p.root).unwrap();
        let text = p.text(&path).unwrap();
        assert_eq!(text, "**Hola**\r\n");
        let new = p.move_draft(&path, &text, Some("Nota")).unwrap().unwrap();
        assert_eq!(new, "raw/Nota.md");
        p.move_draft(&new, &text, None).unwrap();
        assert!(p.raw.is_empty());
        let trash = fs::read_dir(p.root.join(".machine-a-ecrire/trash"))
            .unwrap()
            .next()
            .unwrap()
            .unwrap()
            .path();
        assert_eq!(fs::read_to_string(trash.join("Nota.md")).unwrap(), text);
    }
    #[test]
    fn conflict() {
        let d = tempfile::tempdir().unwrap();
        let mut p = create(d.path(), "Libro").unwrap();
        let path = p.draft("Idea", "antes").unwrap();
        fs::write(p.root.join(&path), "externo").unwrap();
        assert!(p.save(&path, "antes", "mío").is_err());
        assert!(p.move_draft(&path, "antes", None).is_err());
        assert_eq!(p.text(&path).unwrap(), "externo");
        assert!(p.save("header.yaml", &p.header, "").is_err());
    }
    #[test]
    fn document() {
        let d = tempfile::tempdir().unwrap();
        let root = create(d.path(), "Libro").unwrap().root;
        fs::write(root.join("document/index.yaml"), "contents: [a.md]").unwrap();
        fs::write(root.join("document/a.md"), "a").unwrap();
        let mut p = open(&root).unwrap();
        assert!(p.move_draft("document/a.md", "a", None).is_err());
        p.save("document/a.md", "a", "b").unwrap();
        assert_eq!(p.text("document/a.md").unwrap(), "b");
    }
}
