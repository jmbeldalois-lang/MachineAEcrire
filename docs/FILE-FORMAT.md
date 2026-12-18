# Machine à Écrire · Formato de proyecto

Borrador compatible con Monotutor. Las reglas básicas describen el ejemplo. Los perfiles y metadatos opcionales son propuestas para la aplicación futura.

## Estructura mínima

```text
Mi libro/
├── header.yaml
├── document/
│   ├── index.yaml
│   └── apoyos/
│       ├── index.yaml
│       ├── apertura.md
│       ├── calculo/
│       │   ├── index.yaml
│       │   └── fuerzas.md
│       └── cierre.md
└── raw/
```

Se requieren la cabecera y el índice raíz. Cada apartado tiene su propio índice. Los directorios auxiliares pueden crearse al primer uso.

| Ruta | Contenido |
|---|---|
| `raw/` | Borradores Markdown sin asignar. Siempre fuera de la exportación. |
| `resources/bibliography/`, `resources/csl/` | Bases BibTeX y estilos bibliográficos. |
| `resources/images/`, `resources/templates/` | Imágenes y plantillas de publicación. |
| `profiles/` | Ajustes YAML por destino. |
| `output/` | Resultados regenerables. |
| `.machine-a-ecrire/` | Historial, papelera, registro de operaciones y cachés. El manuscrito debe poder leerse sin esta carpeta. |

## Cabecera

Un único mapa YAML, con claves únicas, delimitado por `---` y `...`. Ejemplo para un proyecto que incluye los tres recursos indicados.

```yaml
---
title: "Diseño de apoyos"
author:
  - Juanma Belda
lang: es-ES
toc: false
numbersections: false
bibliography:
  - resources/bibliography/referencias.bib
  - resources/bibliography/lecturas.bib
csl: resources/csl/chicago-author-date-16th-edition.csl
reference-section-title: Referencias
...
```

Para una sola bibliografía se acepta una cadena, como en Monotutor. Omitir los campos de recursos ausentes en proyectos nuevos. Conservar los valores multilínea y las extensiones de Pandoc. Los perfiles propuestos sustituyen claves completas de primer nivel, incluidas las listas, en memoria. La cabecera original permanece intacta.

## Índices y orden

En `document/index.yaml` se declara la secuencia raíz. Un documento vacío usa `contents: []`.

```yaml
contents:
  - apoyos/
```

En `document/apoyos/index.yaml` se intercalan textos y subapartados.

```yaml
title: "Diseño de los apoyos"
contents:
  - apertura.md
  - calculo/
  - cierre.md
```

En `document/apoyos/calculo/index.yaml` se define el segundo nivel.

```yaml
title: "Cálculo de fuerzas"
contents:
  - fuerzas.md
```

Cada entrada es el nombre de un hijo directo. Una barra final identifica una carpeta. Cada hijo aparece una sola vez. El título de los apartados es una cadena no vacía de una línea. La raíz carece de encabezado propio.

El ensamblador emite la cabecera una vez y recorre cada lista en profundidad. Genera un encabezado por apartado según su nivel y copia el contenido de cada Markdown sin añadir el nombre. Separa bloques con una línea en blanco. En el ejemplo se obtiene primero el título de apoyos, luego la apertura, el título de cálculo, las fuerzas y el cierre.

**Consecuencia editorial.** En Markdown, el cierre continúa bajo el último encabezado de cálculo hasta el siguiente encabezado de nivel igual o superior. Si el cierre debe figurar como sección hermana, crear otro subapartado. Advertir antes de exportar niveles superiores a seis.

Como extensiones futuras, `include: false` excluiría una rama completa, `id` aportaría un identificador estable y `numbered: false` marcaría un encabezado sin numerar. El script de Monotutor solo interpreta `title` y `contents`.

## Portabilidad y reparación

- Escribir UTF-8 y LF en archivos nuevos. Admitir CRLF al leer. Evitar reescrituras al abrir.
- Resolver imágenes y bibliografía desde la raíz del proyecto con separador `/`. Ejemplo válido en cualquier fragmento: `![Apoyo](resources/images/apoyo.png)`.
- Rechazar rutas absolutas, componentes de ascenso, enlaces que escapen del proyecto, nombres reservados de Windows y colisiones por mayúsculas o normalización Unicode.
- Al mover desde la bandeja, conservar nombre y bytes e insertar la entrada en destino. Entre apartados, retirar también la entrada de origen. Reordenar dentro de una carpeta solo cambia su índice.
- Mostrar archivos sin indexar y proponer añadirlos al final. Ante ausencias, duplicados o YAML ilegible, conservar el original y bloquear la exportación incompleta. Reconstruir por orden alfabético solo tras confirmación. El orden editorial y los títulos pueden requerir restauración desde una copia.

[Prueba con Monotutor](README.md) · [Implementación](ARCHITECTURE.md)
