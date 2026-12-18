# Machine à Écrire · Documentación

Propuesta inicial para una aplicación de escritorio de escritura científica en Linux y Windows. Estos documentos describen el diseño previsto. El ejemplo permite probar el formato antes de implementar la aplicación.

| Para… | Consulta |
|---|---|
| Entender el trabajo del escritor | [Especificación funcional](SPECIFICATION.md) |
| Crear o recuperar un proyecto a mano | [Formato de archivos](FILE-FORMAT.md) |
| Implementar la aplicación | [Arquitectura](ARCHITECTURE.md) |
| Elegir la siguiente tarea y comprobarla | [Plan de desarrollo](ROADMAP.md) |

## Primera prueba

Localiza [Monotutor](../examples/monotutor/) en el repositorio. La carpeta que contiene `header.yaml` es la raíz del proyecto de escritura. Trabaja sobre una copia para conservar las salidas originales.

Desde esa copia, con Python 3.9 o posterior, PyYAML y Pandoc con citeproc, ejecuta las órdenes siguientes. En Windows puedes sustituir `python` por `py`.

```sh
python ensamblar.py
pandoc --fail-if-warnings --citeproc output/guia.md -o output/prueba.docx
```

La primera orden reemplaza `output/guia.md`. Comprueba en Word o LibreOffice que hay ocho capítulos, doce figuras y una sola sección de referencias con trece entradas. El ejemplo ya lleva numerados los títulos y los pies de figura. Conserva esa numeración al exportar.

Git omite las carpetas vacías. La aplicación deberá admitir que falten directorios opcionales tras clonar el repositorio. Conserva los créditos del estilo CSL y revisa los derechos de distribución de los materiales antes de publicar el ejemplo.
