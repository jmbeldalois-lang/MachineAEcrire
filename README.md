# Machine à Écrire

Versión 0.2 · Editor de proyectos Markdown para Linux y Windows.

Abre una carpeta de escritura, revisa su estructura y lee un fragmento cada vez. La vista de lectura presenta tablas, fórmulas e imágenes locales PNG, JPEG y WebP de `resources/images/`. «Editar Markdown» abre el original en CodeMirror 6. La lectura no ejecuta Pandoc. Las citas y extensiones de Pandoc pueden verse como texto.

## Ejecutar desde el código

Instala Node.js 24 con npm, Rust estable con Cargo y los [requisitos de Tauri 2](https://v2.tauri.app/start/prerequisites/). En Windows se necesitan MSVC con las herramientas de escritorio C++ y WebView2. En Ubuntu 24.04 instala las bibliotecas de desarrollo con:

```sh
sudo apt update
sudo apt install build-essential pkg-config libwebkit2gtk-4.1-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

Desde la raíz del repositorio:

```sh
npm ci
npm run tauri dev
```

La primera compilación descarga dependencias y puede tardar varios minutos. Usa la ventana de escritorio. Abrir la dirección de Vite en un navegador por separado deja fuera el acceso a los archivos.

## Probar la aplicación

1. Pulsa **Abrir proyecto** y elige una copia de `examples/monotutor`. Cambiar un texto modifica el archivo real al guardarlo.
2. Comprueba los 65 fragmentos. Despliega un capítulo y pulsa **Editar Markdown**. Escribe y alterna con **Lectura** para comprobar el resultado. La cabecera YAML sigue siendo de consulta.
3. En **Textos libres**, pulsa **Nuevo texto**. Escribe un nombre y empieza a redactar. El archivo se crea en `raw/` incluso si esa carpeta falta. Puedes plegar el panel con el botón lateral.
4. Espera al indicador **Guardado** o pulsa **Ctrl+S**. Cierra y vuelve a abrir el proyecto para comprobar el contenido. El contador aproxima las palabras separadas por espacios en el Markdown del fragmento activo.
5. Puedes renombrar un texto libre o enviarlo a la papelera. Para restaurarlo, copia su archivo de `.machine-a-ecrire/trash/` a `raw/` con un nombre disponible y vuelve a abrir el proyecto.
6. **Nuevo proyecto** crea una carpeta nueva con sus índices iniciales. Los textos libres quedan fuera de la publicación. La asignación a capítulos y la reorganización de los índices se reservan para la 0.3.

## Guardado y conflictos

Tras 850 ms sin teclear, al navegar y al solicitar el cierre normal, la aplicación comprueba el contenido original antes de reemplazarlo mediante un archivo temporal en la misma carpeta. Si otro programa modificó el texto desde que lo abriste, el guardado se detiene. **Guardar copia** crea otro Markdown en `raw/` con tu versión. Si el proyecto entero está bloqueado, conserva el texto en un editor externo o corrige los permisos y pulsa **Reintentar**. Los cambios pendientes están en memoria. Un cierre forzado o una recarga de la ventana puede perderlos.

Para reproducir el conflicto, abre un texto libre, modifícalo externamente y después escribe en el editor de Machine à Écrire. Comprueba que se muestran las opciones de recuperación y que el archivo externo permanece intacto.

## Verificación

```sh
cargo test --locked -p mae-core
cargo fmt --all --check
npm run build
npm run tauri build -- --no-bundle
```

La última orden compila el ejecutable en `target/release/` sin generar instaladores. Las pruebas del núcleo incluyen la reconstrucción exacta de Monotutor tras normalizar los saltos de línea.

[Documentación](docs/README.md) · [Formato de proyecto](docs/FILE-FORMAT.md) · [Ejemplo](examples/monotutor/)

## Ejecutables de prueba

En GitHub, abre **Actions → Desktop**, selecciona una ejecución correcta de la rama y busca **Artifacts**. Con la sesión iniciada puedes descargar el ZIP de tu sistema durante 14 días. Descomprímelo antes de ejecutar la aplicación.

- Windows x64 requiere WebView2. El ejecutable de prueba no lleva firma digital.
- Linux x64 se compila en Ubuntu 24.04 y necesita WebKitGTK 4.1 y GTK 3. Tras extraerlo, ejecuta `chmod +x machine-a-ecrire` y luego `./machine-a-ecrire` en la carpeta de descarga.

Los ejecutables abren proyectos del disco. Para probar Monotutor utiliza la carpeta de tu copia del repositorio.
