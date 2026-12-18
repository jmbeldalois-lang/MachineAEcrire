# Machine à Écrire · Arquitectura técnica

Diseño propuesto para Linux y Windows. El [formato del proyecto](FILE-FORMAT.md) permite usar el mismo manuscrito con la aplicación, una futura CLI y herramientas externas.

## Límites de responsabilidad

| Componente | Responsabilidad |
|---|---|
| `src/` · React, TypeScript y Vite | Árbol, editor, bandeja, formularios, selección y accesibilidad. |
| `src-tauri/` · Tauri 2 | Diálogos nativos, permisos, comandos tipados y eventos hacia la interfaz. |
| `crates/mae-core/` · biblioteca Rust propuesta | Lectura, validación, movimientos, guardado, recuperación y ensamblado. Sin dependencia de la ventana. |
| Adaptadores de publicación | Detectar versiones, ejecutar Pandoc y filtros, recoger diagnósticos y entregar resultados. |
| `examples/monotutor/` y `tests/` | Proyecto de referencia y pruebas sobre copias temporales. |

El árbol se carga a partir de índices. Se abre el cuerpo de cada texto bajo demanda. La búsqueda y las estadísticas se calculan en segundo plano con cancelación. Las cachés se pueden reconstruir desde los archivos. Las preferencias personales y rutas de herramientas se guardan en la configuración del sistema operativo.

## Operaciones entre interfaz y núcleo

La interfaz recibe un identificador de proyecto al abrir una carpeta elegida por el usuario. Las demás operaciones utilizan rutas relativas verificadas por Rust. Los comandos propuestos son independientes del idioma de la interfaz.

| Operación | Resultado o condición |
|---|---|
| `open_project` | Árbol, revisión e incidencias. La apertura ordinaria no escribe. |
| `read_text` | Contenido y revisión basada en la huella de los bytes. |
| `save_text` | Exige revisión esperada. Devuelve nueva revisión o conflicto. |
| `move_item` | Recibe origen, carpeta destino, posición y revisiones. Rechaza ciclos y colisiones. |
| `validate_project` | Diagnósticos con gravedad, ruta, ubicación si existe y reparación sugerida. |
| `export_project` | Identificador de tarea, progreso, avisos y ruta final. |

## Guardado y movimientos

1. Serializar las escrituras propias de cada proyecto. Comprobar revisiones y permisos, y guardar una versión recuperable.
2. Escribir un temporal junto al destino, sincronizarlo y verificarlo. Aplicar reemplazo seguro específico del sistema. Conservar el borrador ante errores de bloqueo o espacio insuficiente.
3. Para movimientos con varios archivos, registrar el plan, las huellas y las copias de índices antes de modificar el árbol. Mover sin sobrescribir, actualizar índices, verificar el estado final y marcar la operación completada.
4. Si hay una interrupción, comparar el disco con los estados registrados. Completar o revertir de forma repetible cuando sea inequívoco. Si aparece una tercera versión, conservar todas las copias y pedir resolución.

El reemplazo de un archivo no garantiza atomicidad entre carpetas. Los avisos de cambios externos mediante `notify` complementan la verificación de revisiones. Una carpeta sincronizada puede producir conflictos incluso entre dos comprobaciones.

## Edición y fidelidad

CodeMirror 6 será la base de edición en fuente. Evaluar Milkdown sobre WebKitGTK y WebView2 con citas, atributos, notas, ecuaciones, tablas y bloques desconocidos. Conservar el fuente original de las regiones sin editar. Si la conversión pierde información, ofrecer edición localizada en Markdown. Aplicar el mismo criterio al formulario YAML mediante un analizador que conserve comentarios y posiciones.

## Publicación y seguridad

Validar una instantánea coherente, aplicar el perfil y ensamblar desde la raíz. Traducir opciones de índice y numeración a argumentos cuando el destino lo requiera. Para referencias cruzadas automáticas, ejecutar pandoc-crossref antes de citeproc. En Monotutor se conserva la numeración manual.

Invocar procesos mediante argumentos separados, con ejecutables de confianza y sin interpretar comandos del manuscrito. Restringir accesos de la vista previa, bloquear scripts y recursos remotos por defecto y comprobar rutas de archivos locales. Abrir un proyecto nunca ejecuta sus scripts. Generar en un temporal y sustituir la salida tras comprobar el éxito. Mantener el último resultado válido ante errores.

Probar primero con Pandoc local. Antes de distribuir binarios, verificar licencias, versiones compatibles de filtros y disponibilidad de motor PDF. Compilar y probar instaladores DEB y AppImage en Linux, y EXE y MSI en Windows. Documentar dependencias del sistema y comprobar el funcionamiento sin conexión.

[Plan de pruebas y entregas](ROADMAP.md)
