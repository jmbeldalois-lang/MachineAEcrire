# Machine à Écrire · Especificación funcional

El escritor puede empezar por una idea suelta, reorganizar un manuscrito extenso y obtener una publicación reproducible. Los originales permanecen en archivos locales legibles con herramientas convencionales. La escritura y la consulta funcionan sin cuenta ni conexión.

## Recorrido principal

1. **Abrir o crear.** Elegir una carpeta desde el diálogo del sistema. Al crear, mostrar el destino y evitar sobrescribir un proyecto existente. Al abrir, presentar el árbol según los índices y señalar inconsistencias antes de ofrecer reparaciones.
2. **Escribir.** El botón «Nuevo texto» crea un Markdown en la bandeja de textos libres. «Nuevo texto aquí» lo incorpora al apartado seleccionado. El nombre identifica el fragmento en la interfaz. El autor decide si añade encabezados dentro del texto.
3. **Organizar.** Arrastrar una tarjeta antes, después o dentro de un apartado. Mostrar el destino antes de soltar. Ofrecer la misma operación por teclado mediante «Mover a…». Permitir devolver el texto a la bandeja y deshacer el movimiento.
4. **Revisar.** Buscar en el proyecto, filtrar la bandeja y consultar palabras por texto, apartado y documento. La lectura continua respeta los límites de los archivos. Al editar en esa vista debe quedar claro qué fragmento se guardará.
5. **Publicar.** Elegir perfil, formato y destino. Mostrar las incidencias con enlaces al fragmento afectado. Al terminar, ofrecer abrir el resultado o su carpeta.

## Espacio de trabajo

| Zona | Comportamiento esperado |
|---|---|
| Árbol izquierdo | Crear, plegar, renombrar y mover apartados. Distinguir textos y secciones excluidas. |
| Editor central | Alternar fuente, vista dividida y edición visual conservando la posición cuando sea posible. |
| Panel derecho | Alternar textos libres, bibliografía y recursos. Insertar imágenes y citas en el cursor. |
| Barra de estado | Mostrar archivo activo, palabras, cambios pendientes, guardado o conflicto. |

Los paneles laterales se pueden ocultar. El modo de concentración mantiene accesibles el guardado y la salida por teclado. La vista de planificación permitirá reorganizar tarjetas entre apartados con las mismas reglas que el árbol.

## Contenido científico

- Editar la cabecera mediante formulario y YAML. Conservar comentarios y campos personalizados. Si un cambio visual no se puede aplicar con fidelidad, mostrar el cambio propuesto en fuente.
- Buscar por autor, título, año o clave en las bibliografías activas. Admitir citas narrativas, múltiples y con páginas. Mostrar la clave almacenada al editar una cita formateada.
- Sugerir identificadores de figuras, tablas, ecuaciones y secciones. Distinguirlos de las claves bibliográficas. Avisar de identificadores repetidos y destinos ausentes.
- Conservar fórmulas, notas, tablas, atributos y bloques Pandoc. Una construcción desconocida se edita en fuente. Cambiar de vista sin editar debe dejar intacto el archivo.
- Exportar Markdown, DOCX, HTML, EPUB, LaTeX y PDF por fases. Indicar qué motor o filtro falta para cada destino. Permitir seguir trabajando en el resto del proyecto.

## Integridad y recuperación

Guardar tras una pausa y antes de cambiar de texto o cerrar. Mientras haya cambios sin persistir, mantener el estado visible. Ante un fallo, conservar el borrador y ofrecer reintentar o guardar una copia. Si otro editor cambió el original, permitir comparar ambas versiones.

Una colisión de nombres ofrece cancelar o elegir otro nombre. El borrado mueve a una papelera recuperable. La restauración respeta los archivos creados después. El historial local y las copias externas configurables deben permitir recuperar también índices y cabecera.

La importación desde SQLite crea un proyecto independiente y entrega un informe de correspondencias, omisiones y conflictos. El original permanece intacto.

Consulta el [formato](FILE-FORMAT.md) y los [criterios de aceptación](ROADMAP.md).
