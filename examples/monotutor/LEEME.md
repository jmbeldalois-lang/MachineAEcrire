# Monotutor · Proyecto de ejemplo de Machine à Écrire

Abre output/guia.docx para leer la guía. Para editarla, empieza por document/index.yaml. Cada entrada de contents terminada en / abre un apartado. Su index.yaml contiene el título y el orden de lectura. Los títulos conservan la numeración original. Evita añadir numeración automática.

Edita los fragmentos .md dentro de document/. Para incorporar un borrador de raw/, muévelo al apartado y añade su nombre a contents en la posición deseada. Las rutas de imagen parten de la raíz del proyecto. La guía usa los PNG y conserva los SVG editables.

## Regenerar las dos salidas

Desde esta carpeta, con Python 3.9 o posterior, PyYAML y Pandoc con citeproc, ejecuta las dos órdenes siguientes. En Windows puedes sustituir python por py.

    python ensamblar.py
    pandoc --citeproc output/guia.md -o output/guia.docx

Estos comandos reemplazan los archivos generados. El script recorre solo los elementos incluidos en los índices. Los pies de figura ya incluyen la numeración original.

## Bibliografía

header.yaml enlaza el BibTeX proporcionado y el estilo Chicago autor-fecha, 16.ª edición. El bloque #refs del último apartado recibe las referencias citadas. Para cambiar el estilo, guarda otro CSL en resources/csl/ y modifica csl en la cabecera.

Estilo sin modificaciones de Julian Onions y colaboradores, bajo CC BY-SA 3.0. Créditos completos en el propio fichero.
https://github.com/citation-style-language/styles/blob/master/chicago-author-date-16th-edition.csl
https://creativecommons.org/licenses/by-sa/3.0/
