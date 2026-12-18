"""Ejecutar con Python 3 y PyYAML desde la carpeta del proyecto."""
from pathlib import Path
import yaml

root = Path(__file__).resolve().parent
def read(path):
    return path.read_text(encoding="utf-8").strip("\n")

def section(folder, level=0):
    data = yaml.safe_load(read(folder / "index.yaml"))
    if level:
        yield "#" * level + " " + data["title"]
    seen = set()
    for entry in data["contents"]:
        name = entry.removesuffix("/")
        if not name or name in (".", "..") or any(c in name for c in "/\\:") or name in seen:
            raise ValueError(entry)
        seen.add(name)
        path = folder / name
        if path.is_symlink():
            raise ValueError(entry)
        if entry.endswith("/"):
            yield from section(path, level + 1)
        elif name.endswith(".md"):
            yield read(path)
        else:
            raise ValueError(entry)

text = "\n\n".join([read(root / "header.yaml"), *section(root / "document")]) + "\n"
with (root / "output/guia.md").open("w", encoding="utf-8", newline="\n") as out:
    out.write(text)
