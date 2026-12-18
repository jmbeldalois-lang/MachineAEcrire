# Machine à Écrire

Versión 0.1 · Explorador de proyectos Markdown para Linux y Windows.

Abre una carpeta de escritura, revisa su estructura y lee un fragmento cada vez. La vista de lectura presenta tablas, fórmulas e imágenes locales PNG, JPEG y WebP de `resources/images/`. «Ver Markdown» muestra el original. La lectura no ejecuta Pandoc. Las citas y extensiones de Pandoc pueden verse como texto.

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

1. Pulsa **Abrir proyecto** y elige `examples/monotutor`, la carpeta que contiene `header.yaml`.
2. Comprueba que hay 65 textos. Despliega un capítulo y navega con Anterior y Siguiente. Alterna la lectura y el Markdown. Consulta la cabecera y el informe de validación.
3. Pulsa **Nuevo proyecto**, escribe un nombre y elige la carpeta que lo contendrá. Si ese nombre existe se rechaza la operación. El nuevo proyecto tendrá una cabecera y un índice vacío.
4. Para incorporar contenido en esta versión, crea un archivo UTF-8 `document/nota.md` con un editor externo y escribe `contents: [nota.md]` en el índice vacío `document/index.yaml`. Vuelve a abrir la carpeta.

La versión 0.1 permite crear proyectos y consultar documentos en modo de solo lectura. Comprueba la cabecera, los índices, las rutas de los fragmentos y la existencia de bibliografías y estilos declarados. Los errores en una rama se muestran sin reparar los originales. La edición integrada, las operaciones con borradores y la exportación desde la interfaz se incorporarán en [fases posteriores](docs/ROADMAP.md).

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
