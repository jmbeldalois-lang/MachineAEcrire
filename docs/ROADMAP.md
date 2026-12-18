# Machine à Écrire · Plan de desarrollo

Hitos propuestos, sin fechas comprometidas. Cada versión se acepta por resultados observables. La integridad de los datos se prueba desde la primera operación de escritura.

## Primer cambio en el repositorio

1. Confirmar que `examples/monotutor/header.yaml` y `examples/monotutor/document/index.yaml` están en el nivel esperado. Mantener el nombre real de la carpeta de forma coherente en Linux.
2. Crear una prueba sobre una copia temporal que recorra los índices y compare el Markdown reconstruido con la salida de referencia. Seguir las [instrucciones del ejemplo](README.md).
3. Implementar la lectura y validación en Rust. Mostrar el árbol en una ventana Tauri y abrir un fragmento en modo lectura.
4. Comparar las huellas de los originales antes y después. Registrar en integración continua las versiones de las herramientas y los resultados de Linux y Windows.

## Hitos y criterios de aceptación

| Versión | Entrega | Prueba de aceptación |
|---|---|---|
| 0.1 | Crear, abrir y validar | Crear un proyecto vacío. Abrir Monotutor sin escrituras. Informar de índices dañados sin perder textos. |
| 0.2 | Fuente, bandeja y guardado | Escribir en raw, cerrar y reabrir. Simular falta de permisos y recuperar el borrador. |
| 0.3 | Árbol editable | Mover, devolver, reordenar y deshacer con teclado y ratón. Interrumpir cada paso de un movimiento y recuperar ambas carpetas. |
| 0.4 | Edición visual y dividida | Alternar vistas sin cambios de bytes. Editar un párrafo y verificar que se conservan fórmulas, citas y bloques vecinos en ambos sistemas. |
| 0.5 | Recursos y cabecera | Importar una imagen, mover el texto y comprobar el enlace. Editar el título conservando comentarios YAML y claves desconocidas. |
| 0.6 | Publicación básica | Obtener Markdown, DOCX y HTML. Un error de Pandoc mantiene la salida anterior. |
| 0.7 | Citas, referencias y perfiles | Resolver las 13 claves del ejemplo. Probar dos bibliografías, un CSL ausente y referencias cruzadas automáticas en un caso separado. |
| 0.8 | Revisión y recuperación | Buscar, leer en continuo, restaurar una versión y recuperar el proyecto desde una copia externa. |
| 0.9 | Migración y distribución | Importar una copia SQLite sin alterar el origen. Comparar contenido y orden. Verificar PDF, EPUB y LaTeX con las dependencias documentadas. |
| 1.0 | Versión estable | Instalar en equipos limpios de ambos sistemas, editar sin conexión y transferir un proyecto de ida y vuelta sin pérdida. |

## Referencia de regresión

La copia inicial de Monotutor contiene 69 índices contando la raíz, 68 apartados de todos los niveles, 65 fragmentos y nueve entradas principales, correspondientes a ocho capítulos y Referencias. Hay doce PNG y doce SVG. Verificar las doce figuras insertadas, una sola sección bibliográfica y trece referencias resueltas.

Comparar el Markdown con la referencia normalizando únicamente los saltos de línea de plataforma. Para DOCX comprobar estructura, texto, ecuaciones, medios y citas. Los bytes del contenedor pueden variar con el generador.

Añadir casos pequeños para un apartado vacío, texto después de un subapartado, borrador excluido, entradas repetidas, nombres incompatibles con Windows y cambios externos simultáneos. Medir apertura, memoria y búsqueda con un proyecto sintético de 500 000 palabras en 300 archivos antes de fijar umbrales.

## Decisiones pendientes

La selección del editor visual depende de las pruebas de fidelidad. El importador requiere conocer el esquema SQLite real. La CLI y el tablero de planificación se podrán desarrollar sobre las operaciones ya verificadas del núcleo.

[Especificación](SPECIFICATION.md) · [Formato](FILE-FORMAT.md) · [Arquitectura](ARCHITECTURE.md)
