---
title: "Diseño de los apoyos y de la barra de un monotutor de rodilla"
subtitle: "Guía de diseño paso a paso: apoyos, cierres, barras y uniones"
author: "Asignatura de Exoesqueletos"
date: "11 de diciembre de 2026"
lang: es-ES
fontsize: 11pt
geometry: margin=22mm
colorlinks: true
toc: false
csl: resources/csl/chicago-author-date-16th-edition.csl
bibliography: resources/bibliography/referencias.bib
reference-section-title: Referencias
figureTitle: Figura
tableTitle: Tabla

figPrefix:
  - "Figura"
  - "Figuras"

tblPrefix:
  - "Tabla"
  - "Tablas"
...

# 1. Objetivos y alcance

Este texto explica cómo diseñar los apoyos y la estructura lateral de un monotutor de rodilla. Relaciona el contacto con el cuerpo, el alineamiento, la precarga y la respuesta de los tejidos con el dimensionamiento de la barra y la transmisión de cargas. Incluye modelos de cálculo, ejemplos resueltos y preguntas para orientar el trabajo y comprobar la comprensión de sus hipótesis.

El punto de partida es la articulación de cuatro barras cruzadas diseñada previamente. El siguiente paso consiste en decidir cómo conectarla al muslo y a la pierna y cómo transmitir sus cargas mediante una estructura lateral. **Monotutor** significa una única cadena estructural lateral, con una rama proximal y otra distal unidas mediante la articulación existente.

El resultado será un diseño preliminar con geometría acotada, un modelo de cargas, comprobaciones mecánicas y una comparación de la respuesta dinámica de interfaces con distinta rigidez. Se conserva la articulación de cuatro barras como condición de contorno. El diseño del actuador queda fuera del alcance de este texto; los cálculos no requieren OpenSim.

La pregunta que guía el estudio es: Como diseñar un sistema que aplique de manera eficiente cargas al sistema esquelético a través de los tejidos blandos y que permita seguir el movimiento.

Al finalizar el estudio y los ejercicios, deberías poder:

1. Dibujar el camino de cargas entre articulación, barra, apoyos, correas y segmentos corporales.
2. Dimensionar separaciones, áreas de contacto y cierres sin interpretar una presión media como garantía de seguridad.
3. Comprobar flexión en dos planos, torsión y una unión de la barra.
4. Convertir una rigidez lineal de contacto en rigidez angular y sumar correctamente deformabilidades en serie.
5. Calcular e interpretar una respuesta en frecuencia, distinguiendo transmisión del par y movimiento de la rodilla.
6. Proponer una mejora con evidencia cuantitativa y señalar qué falta para validarla.

## 1.1. Mantener una posición no es lo mismo que acompañar el movimiento

Inmovilizar una articulación y acompañar su movimiento plantean exigencias diferentes. Un apoyo que mantiene una postura puede resultar insuficiente cuando debe conservar su posición relativa y transmitir cargas durante una flexión repetida. Por eso hay que verificar el montaje en movimiento, además de observarlo en reposo.

La comparación no define dos categorías excluyentes: una órtesis también puede asistir o permitir movimiento, y un exoesqueleto puede limitarlo. La diferencia útil para el diseño es la **función encomendada**: mantener una posición, guiar una trayectoria, transmitir un momento o descargar una parte del peso. Cada función requiere un camino de cargas y unas comprobaciones propias.

## 1.2. Define el montaje antes de abrir el CAD

El ejemplo que seguirás utiliza **dos brazaletes en el muslo y dos en la pierna**, unidos a las ramas proximal y distal de la estructura lateral. Cada brazalete tiene un apoyo posterior, una zona de unión lateral y un cierre anterior. Esta configuración permite relacionar cuatro piezas físicas con las dos resultantes de cada segmento que aparecen en los cálculos. También puedes utilizar un apoyo largo por segmento, pero tendrás que identificar dentro de él las zonas equivalentes A y B.

La articulación de cuatro barras se mantiene como subensamblaje móvil. La rama del muslo se fija al eslabón solidario al muslo y la de la pierna al solidario a la pierna. **No fijes ambas ramas al mismo eslabón ni uses una pletina continua que puentee la articulación.** En el ensamblaje identifica qué pieza sigue a cada segmento.

Completa esta ficha antes de dibujar:

| Decisión | Dato de partida del ejemplo | Qué debes anotar en tu diseño |
|:--|:--|:--|
| Función | Transmitir un momento entre muslo y pierna conservando la flexión | Función y segmentos a los que se conecta |
| Lado de montaje | Una estructura lateral | Pierna elegida y lado exterior |
| Recorrido a comprobar | 0°, 30°, 60° y 90° de flexión como posturas de referencia | Rango real del mecanismo y posturas intermedias |
| Momento sagital de cálculo | 8 N·m | Fuente del valor o conservación del caso del ejercicio |
| Flexión frontal y torsión | 2 N·m y 2,5 N·m | Diagramas que explican esas componentes |
| Geometría inicial por rama | h = 50 mm; a = 160 mm | Cotas medidas después de colocar los apoyos |
| Barra inicial para el CAD | Pletina de 24 × 6 mm | Sección y orientación; comparación con 24 × 4 mm |
| Contacto | Cuatro brazaletes, con cierre regulable | Piezas, zonas que presionan y sentido de sus resultantes |
| Fabricación | Pletina y apoyos con uniones desmontables | Proceso disponible y operaciones necesarias |

Estas cifras forman un **caso de diseño para cálculo y banco**, no dimensiones universales de una ortesis. En particular, los 50 mm iniciales pueden resultar incompatibles con la anatomía o con el mecanismo: si ocurre, cambia la posición y recalcula.

## 1.3. Qué debes decidir de cada pieza

| Pieza | Primera decisión | Comprobación antes de darla por terminada |
|:--|:--|:--|
| apoyo | Dónde apoya, qué contorno sigue y por dónde se abre | Permite colocar el miembro, mantiene su orientación y no invade el volumen barrido por la articulación |
| Acolchado | Espesor, extensión y posibilidad de sustitución | No crea un borde o una arruga que concentre el contacto; su deformación está incluida en la interfaz |
| Correa | Recorrido, anchura, regulación y anclaje | Se puede cerrar de forma repetible y produce la dirección de fuerza prevista |
| Barra | Sección, orientación y longitud hasta los anclajes | Supera los cálculos de flexión y torsión y deja espacio al mecanismo |
| Unión | Superficies en contacto, tornillos y modo de transmisión | Resiste las fuerzas calculadas y puede montarse con herramientas |
| Conjunto | Relación entre alineamiento y deformación | La ayuda no se pierde principalmente en holguras o deformaciones de los apoyos |

**Resultado de este bloque:** un croquis de conjunto con las piezas numeradas y una ficha de requisitos. Todavía no necesitas redondear bordes ni modelar roscas.

# 2. Cómo trabajar con este material

El recorrido de estudio va del contacto con el cuerpo al comportamiento del conjunto. Antes de calcular una sección, identifica qué fuerzas debe transmitir cada pieza y qué movimientos deben seguir siendo posibles.

| Etapa | Trabajo propuesto | Resultado que debes obtener |
|:--|:--|:--|
| Requisitos y camino de cargas | Define la función del monotutor y dibuja cómo pasan las cargas entre el mecanismo y el cuerpo | Requisitos y diagramas de cuerpo libre |
| Diseño de apoyos | Relaciona anatomía, separación, área, cierre y ajuste | Croquis acotado y estimación de fuerzas y presiones |
| Dimensionamiento de la barra | Comprueba flexión en dos planos, torsión y una unión | Comparación de dos secciones y justificación de la unión |
| Rigidez y respuesta dinámica | Combina las interfaces y la barra, y estudia la transmisión del par | Rigidez equivalente, ganancia, fase y respuesta temporal |
| Revisión del conjunto | Contrasta las mejoras y sus limitaciones | Diseño revisado y propuesta de verificación |

Puedes utilizar los ejemplos resueltos para contrastar tus resultados. Reproduce al menos un cálculo a mano, comprueba las unidades y modifica después un parámetro para explicar qué cambia y por qué. Para ampliar cada apartado, consulta los fragmentos de las lecturas indicados en el apartado 3.

## Material necesario y condiciones de trabajo

Necesitarás el CAD de la articulación previamente diseñada, las dimensiones antropométricas de referencia o un maniquí, y los archivos asociados a la práctica. Si trabajas con objetos físicos, utiliza una regla o un calibre para documentar las dimensiones.

Los cálculos pueden realizarse con MATLAB básico, sin las herramientas de control ni de ajuste. También pueden reproducirse con otro programa que permita implementar las ecuaciones. Los datos numéricos de los ejemplos son **sintéticos y se utilizan con fines didácticos**: permiten comparar soluciones sin realizar ensayos sobre personas.

La actividad puede completarse mediante CAD y cálculo. Si se realizan ensayos en banco, se utilizará una pieza o un sustituto mecánico del miembro. Las pruebas de dolor o de carga sobre personas no forman parte del trabajo propuesto.

## 2.1. Toma las medidas en un orden reproducible

1. Sitúa el miembro de referencia o su modelo geométrico en la postura elegida como extensión de trabajo. Guarda esa postura en el ensamblaje.
2. Define una referencia O en la zona de conexión de cada rama al mecanismo. En un cuatro barras, O es una **referencia de montaje**, no un centro anatómico fijo ni el centro instantáneo válido para todos los ángulos. Conserva la cinemática ya diseñada.
3. Traza sobre cada segmento una coordenada longitudinal $\ell$ que crece desde O hacia el extremo de la rama: proximal en el muslo y distal en la pierna. Para los cálculos de sección se mantienen los ejes $x$ anteroposterior, $y$ mediolateral y $z$ longitudinal del apartado 5.4. No confundas una distancia positiva $\ell$ con el signo de una coordenada global.
4. Marca dos estaciones: A, próxima a la rodilla, y B, más alejada. Mide **h = OA** y **a = AB** entre las posiciones de las resultantes previstas, no entre bordes de correas. La longitud hasta B es h + a; la pieza física puede prolongarse para alojar tornillos o terminar el apoyo.
5. En cada estación registra diámetro anteroposterior, diámetro mediolateral y contorno, además de las zonas anatómicas que condicionan el apoyo. Si dispones de una malla, extrae una sección transversal. No sustituyas automáticamente un contorno ovalado por una circunferencia de perímetro equivalente.
6. Guarda vistas anterior, lateral y posterior y marca dónde se tomarán las resultantes. Así podrás comprobar si siguen en el mismo lugar al flexionar.

![Figura 1. Referencia O, estaciones A y B y cotas h y a por segmento. La representación es geométrica y no localiza regiones anatómicas seguras.](resources/images/10_estaciones_medida.png){#fig:medidas width=95%}

En la **figura 1**, h es la distancia de montaje a la zona próxima y a es la separación longitudinal de los apoyos. **Aquí a no es una distancia hacia delante del miembro.** Tampoco debe confundirse con los semiejes de una elipse, que se escribirán de otra manera.

Para empezar sin un escaneado, utiliza el siguiente miembro geométrico sintético. Todas las dimensiones corresponden a su superficie sin acolchado:

| Estación | Distancia $\ell$ a O | Diámetro AP | Diámetro ML | Anchura axial inicial del brazalete |
|:--|--:|--:|--:|--:|
| A del muslo | 50 mm | 110 mm | 125 mm | 40 mm |
| B del muslo | 210 mm | 145 mm | 160 mm | 40 mm |
| A de la pierna | 50 mm | 90 mm | 100 mm | 40 mm |
| B de la pierna | 210 mm | 75 mm | 85 mm | 40 mm |

Une las secciones mediante un loft o interpolación de contornos. El miembro sintético sirve para definir y comprobar el CAD, pero no identifica nervios, vasos o prominencias. Si trabajas con una anatomía concreta, sustituye estos datos y revisa las posiciones antes de conservar h y a.

## 2.2. Organiza los parámetros del CAD

Crea parámetros con nombres que puedas relacionar con los cálculos: `h_muslo`, `a_muslo`, `h_pierna`, `a_pierna`, `b_barra`, `t_barra`, `w_apoyo`, `t_apoyo`, `t_acolchado`, `s_tornillos` y `d_paso`. Usa las mismas unidades en cada documento o convierte expresamente.

Empieza con **un** brazalete parametrizado y genera después las otras tres versiones cambiando contorno y posición. Mantén separados el cuerpo de referencia, el acolchado, el apoyo, la correa y la barra. Una intersección entre ellos no demuestra contacto correcto: revisa qué superficie transmite la carga.

**Antes de continuar:** debes poder cambiar a de 160 a 200 mm y localizar qué piezas se desplazan, qué longitudes cambian y qué cálculos necesitan repetirse.

# 3. Qué aportan las lecturas

| Fuente | Fragmento útil | Concepto que ayuda a estudiar |
|:--|:--|:--|
| Belda-Lois, Poveda y Vivas (2008) | Apartado 5.6, pp. 154–156 | Anatomía de las zonas de apoyo y límites de interpretación de los umbrales de dolor |
| Wang et al. (2018) | Apartado II.A, pp. 4266–4267; figuras 2–3 | Dos zonas por segmento y efectos de una estructura lateral |
| Silva et al. (2010) | Apartado de contacto, pp. 375–377; discusión, pp. 385–386 | Contacto no lineal, fricción, pretensión y sensibilidad del modelo |
| Armitage et al. (2021) | Introducción y discusión | Qué mide un sensor de interfaz y qué no demuestra una presión aislada |
| Belda Lois (2009) | Apartados 2.2.2.3–2.2.2.4, pp. 96–100; ecuaciones 2.9–2.12 | deformabilidades en serie y pérdida de efectividad por el contacto |
| Clark y Lunsford (1978) | Análisis de barras laterales ortésicas | Relación entre geometría de sección y rigidez a flexión |
| Gerez y Vieira (2019) | Apartado 3.2 | Secuencia de cargas, cálculo de barras y comprobación de uniones |
| MIT, mecánica estructural | Capítulo 8, tabla de torsión rectangular | Diferencia entre constante torsional y momento polar |
| Abraira y Ginty (2013) | Clasificación de aferencias cutáneas | Tipos de receptores cutáneos y adaptación sensorial |
| Schiebl et al. (2025) | Caracterización de interfaz de miembro superior | Ejemplo de rigidez no lineal y dependiente de dirección; no aporta parámetros de rodilla |
| Gefen et al. (2022) | Etiología del daño por presión | Diferenciar presión de interfaz, deformación tisular y tolerancia |

Al estudiar el diseño de los apoyos, conviene distinguir las siguientes simplificaciones de los criterios que realmente permiten valorar una solución:

| Interpretación que requiere matiz | Criterio de diseño |
|:--|:--|
| Mantener la presión por debajo del umbral de dolor garantiza seguridad | El dolor, la lesión tisular y la isquemia son fenómenos distintos. No existe aquí una presión universal de aceptación. |
| Todo montaje de rodilla necesita exactamente cuatro fijaciones | La justificación de dos zonas por muslo y dos por pierna está desarrollada expresamente en Wang. Es una solución bajo sus hipótesis, no una regla universal. |
| Situar todos los apoyos lo más lejos posible de la rodilla | Para un par de fuerzas importa su separación dentro de cada segmento; uno puede quedar próximo a la articulación si respeta sus espacios de movimiento. |
| Correas elásticas y acolchado mejoran siempre el apoyo | Hay que comprobar la rigidez en la dirección de transmisión. La conformabilidad y la baja rigidez global no son equivalentes. |
| Polipropileno y velcro son automáticamente hipoalergénicos y transpirables | Son familias de soluciones; esas propiedades dependen del producto, acabado, limpieza y condiciones de uso. |

## 3.1. Utiliza las lecturas para resolver decisiones concretas

No necesitas extraer de un artículo una geometría completa que copiar. Consulta cada fuente cuando debas responder una pregunta de tu diseño:

| Pregunta que debes resolver | Lectura a consultar | Dato o argumento que debes llevar al informe |
|:--|:--|:--|
| ¿Dónde conviene revisar el contacto con más detalle? | Belda-Lois et al. | Zonas anatómicas consideradas y por qué afectan al croquis |
| ¿Cómo represento el par transmitido al segmento? | Wang et al. | Diagrama de las resultantes y condiciones de la configuración estudiada |
| ¿Qué cambia al apretar o cambiar el acolchado? | Silva et al. y Schiebl et al. | Qué comportamiento puede variar y qué parámetro tendrías que medir |
| ¿Qué puedo concluir de un mapa de presión? | Armitage et al. y Gefen et al. | Magnitud medida y limitaciones de interpretación |
| ¿Cómo selecciono la sección y su orientación? | Clark y Lunsford; MIT | Relación entre carga, eje de flexión, torsión y geometría |
| ¿Qué fuerza llega a cada tornillo? | Barrett, manual NASA | Reparto por carga directa y por momento, conforme al modelo de unión [@barrett1990] |

El resultado de la consulta debe ser una decisión aplicada a tu dibujo o cálculo. Una lista de referencias sin esa relación no justifica la pieza.

# 4. Los apoyos son parte de la transmisión

## 4.1. Tres pautas de contacto que hay que compatibilizar

El diseño del contacto parte de tres pautas: proteger regiones con estructuras nerviosas o vasculares superficiales, evitar concentraciones excesivas de presión y repartir las cargas sobre una superficie suficiente. Son puntos de partida, pero no completan el diseño mecánico: también necesitamos que los apoyos mantengan el alineamiento y transmitan las cargas en las condiciones de movimiento previstas.

| Pauta de contacto | Pregunta mecánica que hay que añadir |
|:--|:--|
| Proteger zonas sensibles | ¿Dónde se pueden situar las resultantes sin perder el brazo de palanca necesario? |
| Limitar las presiones | ¿Qué precarga y qué rigidez tangente quedan en la dirección de transmisión? |
| Repartir la carga | ¿Se mantiene una geometría de contacto estable cuando cambia la forma del miembro? |

El área de contacto y la precarga deben estudiarse conjuntamente. El objetivo es **buscar estabilidad y rigidez suficiente bajo restricciones de contacto**, no maximizar la presión ni minimizar el área. Un apoyo localizado puede facilitar el control geométrico de su zona de contacto, pero también eleva presiones y puede empeorar el reparto de cargas. Un apoyo ancho bien conformado puede proporcionar buen alineamiento: la anchura no determina por sí sola el resultado.

**Pregunta inicial:** si una correa muy blanda resulta cómoda en reposo, ¿qué parte del giro impuesto al mecanismo llega al segmento y qué parte se emplea en deformar la interfaz? Esta pregunta se resolverá con el modelo del apartado 6.

## 4.2. De un momento articular a fuerzas de contacto

Un momento no se transmite a través de un punto aislado. Para obtener un par de fuerzas de magnitud $F$, opuestas y separadas una distancia perpendicular $a$:

$$M=Fa,\qquad F=\frac{M}{a}.$$

Si se adopta para el ejercicio un momento transmitido de $8\,\mathrm{N\,m}$ y $a=160\,\mathrm{mm}$, cada resultante tiene magnitud $50\,\mathrm{N}$. Con $a=200\,\mathrm{mm}$ serían $40\,\mathrm{N}$. El momento de $8\,\mathrm{N\,m}$ es una carga de diseño prescrita para comparar soluciones, no una estimación del momento total de rodilla durante la marcha.

![Figura 2. Dos resultantes por segmento y efecto de su separación. Elaboración propia; configuración inspirada en Wang et al. (2018).](resources/images/01_camino_cargas.png){#fig:fuerzas width=95%}

En el ejemplo el momento neto se transmite con dos resultantes por segmento y sin fuerza neta adicional. Si aparecen aceleraciones, peso propio, una fuerza externa o una geometría distinta, se deben escribir de nuevo los equilibrios:

$$\sum\mathbf F=\mathbf 0,\qquad
\sum\mathbf M_O=\mathbf 0,\qquad
\mathbf M_O=\sum_i\mathbf r_i\times\mathbf F_i+\sum_j\mathbf C_j.$$

Se cuentan **zonas donde aparece una resultante**, no únicamente correas. Un apoyo envolvente puede contener varias zonas de contacto; una correa blanda puede mantenerlo cerrado sin ser el único elemento que transmite el momento. Wang estudia una configuración de cuatro zonas para una órtesis de rodilla sin fijaciones rígidas al tronco o al pie; esa condición limita la generalización de su resultado [@wang2018].

### Procedimiento 1. Coloca los apoyos y calcula sus fuerzas

1. Dibuja por separado el cuerpo libre de la rama del muslo y el de la pierna. Señala en cada uno el momento que recibe del mecanismo y las reacciones en A y B.
2. Para el caso de par puro, coloca dos reacciones transversales opuestas. Con a = 160 mm y M = 8 N·m, escribe F = 8/0,160 = **50 N en A y 50 N en B**. No son dos fuerzas de 25 N: cada una forma parte del mismo par.
3. Comprueba el equilibrio de fuerzas y momentos. Si dibujas las fuerzas **sobre el miembro**, invierte las flechas que has dibujado **sobre la barra**. En la figura 2 se distingue la función del par y su separación.
4. Repite con a = 200 mm: las fuerzas bajan a 40 N, pero B se aleja y la rama puede ocupar más longitud. Decide si ese espacio existe antes de aceptar la mejora.
5. Repite invirtiendo el signo del momento. Localiza qué superficie del apoyo o del cierre permite transmitir cada fuerza. Un apoyo unilateral no puede tirar de la piel: para invertir la resultante hace falta contacto en otra zona o una sujeción que cierre el recorrido de fuerzas.
6. Si tu CAD tiene apoyos oblicuos, utiliza la distancia perpendicular entre las líneas de acción. La distancia entre centros de piezas solo coincide con el brazo a cuando la geometría lo permite.

| Geometría de prueba | h | a | Distancia a B | Fuerza de cada resultante |
|:--|--:|--:|--:|--:|
| Inicial | 50 mm | 160 mm | 210 mm | 50 N |
| Apoyos más separados | 50 mm | 200 mm | 250 mm | 40 N |
| Zona próxima desplazada, misma separación | 80 mm | 160 mm | 240 mm | 50 N |

El tercer caso reduce interferencias cerca de la rodilla si la anatomía lo permite, pero **no reduce F**: desplaza las dos estaciones conservando a. También aumenta la deformabilidad de flexión de la rama al aumentar h. Anota ambos efectos.

**Lo que debe quedar en el plano:** centros A y B, h, a, direcciones de fuerza, sentido del momento y superficies físicas que transmiten las reacciones. Si alguna flecha no llega a una superficie de contacto o cierre, el camino de cargas está incompleto.

## 4.3. Presión media, picos y cizalladura

Para una estimación preliminar:

$$p_{\mathrm{media}}=\frac{F_n}{A_{\mathrm{ef}}}.$$

Con $F_n=50\,\mathrm N$ y $A_{\mathrm{ef}}=20\,\mathrm{cm^2}=0.002\,\mathrm{m^2}$, se obtiene $25\,\mathrm{kPa}$. Esto **no permite aceptar el apoyo**: no incluye precarga de la correa, picos en bordes, cizalladura, duración, humedad ni variaciones anatómicas. El área efectiva tampoco tiene por qué coincidir con el área exterior del apoyo.

Si se dispone de un mapa discretizado de presión normal:

$$F_n\simeq\sum_i p_i A_i.$$

Comprobar que la integral corresponde a la componente normal y a la superficie considerada. En un apoyo curvo, las fuerzas tienen normales distintas y se suman vectorialmente. Un sensor de presión normal no caracteriza por sí solo la cizalladura. La revisión de Armitage documenta dificultades de calibración y ausencia de umbrales clínicos estandarizados de aplicación general [@armitage2021].

El capítulo de Belda-Lois y colaboradores distingue expresamente las cargas puntuales e instantáneas de la carga externa sostenida: sus valores de PPT no son límites para diseñar una sujeción prolongada [@belda2008]. Los resultados de contacto de Silva pertenecen a un modelo de AFO con geometría y pretensión propias; no deben convertirse en presiones admisibles de esta rodillera [@silva2010].

**Pregunta de comprensión:** dos apoyos producen la misma presión media. Uno tiene un borde estrecho y el otro una superficie continua. ¿Qué información falta para comparar su comportamiento?

**Orientación para el razonamiento:** considera la distribución espacial, los máximos o percentiles robustos, el área realmente cargada y la evolución temporal de la presión. Añade la cizalladura, la migración y el ajuste: una misma media puede corresponder a condiciones de contacto muy diferentes.

### Presión mantenida, molestia y daño tisular

No se utiliza un umbral universal de presión como criterio de aceptación del apoyo. La tolerancia depende de la localización, duración, geometría, deformación interna y estado de los tejidos. La presión de interfaz orienta la comparación entre montajes, pero no predice por sí sola el daño [@gefen2022].

La aparición de molestia o dolor aporta información que obliga a revisar el contacto, pero su ausencia no demuestra ausencia de lesión. Tampoco se consideran equivalentes el umbral de detección, el de molestia y el umbral de dolor por presión. Especificar qué percepción se está registrando, la superficie del indentador, velocidad de aplicación y duración de la carga antes de comparar resultados.

Para interpretar los datos de sensibilidad, analiza las condiciones de medida de las publicaciones y distingue sus resultados de una presión admisible de uso prolongado. Las comprobaciones mecánicas propuestas se realizan en banco, sin ensayos de dolor sobre compañeros.

### Catálogo breve de receptores cutáneos

La tabla resume la clasificación habitual del tacto; **RA** significa adaptación rápida y **SA**, lenta [@abraira2013].

| Receptor o terminación | Adaptación y respuesta característica |
|:--|:--|
| Complejos de Merkel | SA-I: indentación sostenida, bordes y detalles espaciales |
| Terminaciones asociadas clásicamente a Ruffini | SA-II: estiramiento cutáneo; la correspondencia anatómica no es inequívoca |
| Corpúsculos de Meissner | RA-I: cambios de contacto y movimiento sobre la piel |
| Corpúsculos de Pacini | RA-II: vibración de frecuencia relativamente alta |
| Terminaciones libres nociceptivas | Estímulos mecánicos potencialmente lesivos; no se reducen a un sensor de presión estática |

Los receptores rápidos responden especialmente a cambios del estímulo; los lentos mantienen actividad durante una indentación sostenida. Esto no equivale a que los primeros carezcan de respuesta a cualquier señal lenta. La clasificación clásica se estudia sobre todo en piel glabra; muslo y pierna tienen piel pilosa y aferencias foliculares. No se trasladan directamente sensibilidades de la mano a estos apoyos.

**Aplicación al diseño:** una presión casi constante, una carga que aumenta lentamente, un borde que roza y una vibración no generan la misma experiencia sensorial. La valoración del apoyo debe describir también la evolución temporal del estímulo.

La adaptación sensorial no se identifica con el ancho de banda mecánico del apartado 6: son fenómenos distintos y sus parámetros no se sustituyen entre sí.

### Procedimiento 2. Elige un área de contacto y justifica el cambio

1. Parte de la componente normal F_n que acabas de calcular. Para comparar áreas, utiliza inicialmente F_n = 50 N en una zona; si tu apoyo es oblicuo, descompón primero la fuerza.
2. Dibuja el área **prevista** de contacto en el croquis. Como geometría ilustrativa, una región de 40 mm por 50 mm tiene 2000 mm² = 20 cm². Esa multiplicación solo describe una superficie cargada plana o un área superficial definida; no convierte todo el apoyo curvo en un apoyo uniformemente presionado.
3. Calcula la presión media debida a la carga incremental del ejercicio. La tabla permite elegir qué alternativa merece modelarse:

| Área efectiva supuesta | Presión media para 50 N | Interpretación geométrica |
|--:|--:|:--|
| 10 cm² | 50 kPa | Zona más localizada; revisar bordes y concentración |
| 20 cm² | 25 kPa | Caso de referencia |
| 30 cm² | 16,7 kPa | Mayor superficie si el contorno permite cargarla |
| 40 cm² | 12,5 kPa | Solo mejora si realmente participa esa superficie |

4. Distingue la presión asociada al cierre de la que cambia al aplicar el momento. Si mides presión con y sin carga, conserva ambos mapas. En un contacto no lineal no supongas que se superponen sin comprobarlo.
5. Si un borde concentra la carga, modifica primero su contorno, la transición del acolchado o la posición de la resultante. Si toda la zona está poco cargada y el montaje migra, revisa el cierre y la geometría antes de aumentar la superficie.
6. Recalcula después del cambio. Un área mayor que pierde contacto al flexionar no es equivalente a una superficie que mantiene la carga.

**Decisión esperada:** selecciona dos áreas para compararlas y escribe qué geometría cambia entre ellas. No elijas una presión admisible sin una justificación específica. Estas cifras son una comparación mecánica, no umbrales de aceptación del contacto humano.

## 4.4. Anatomía y geometría de los apoyos

Identificar en el croquis rótula, cabeza del peroné y trayecto superficial del nervio peroneo común, cresta y tuberosidad tibiales, hueco poplíteo y regiones de movimiento de rodilla y tobillo. Según la longitud elegida también importan la región inguinal y las prominencias proximales. Son zonas que requieren alivio, separación o revisión específica, no un mapa de áreas universalmente prohibidas para todo tipo de contacto [@belda2008].

Diseñar bordes redondeados, transiciones progresivas de rigidez y un contorno que reparta la carga. Un alivio se resuelve dejando espacio y desviando el camino de fuerzas; un resalte convexo orientado hacia la piel puede concentrar la presión. Verificar el espacio en extensión, flexión intermedia y flexión máxima prevista, incluyendo las posiciones del mecanismo de cuatro barras.

Como propuesta de diseño para este ejercicio, considera **al menos tres zonas de contacto diferenciadas por segmento corporal** para ayudar a mantener la orientación del apoyo. Pueden pertenecer a un mismo apoyo envolvente: no tienen que ser tres correas independientes. Hay que identificar su posición, normal de contacto, cierre y función durante la flexión.

Esta pauta no contradice el modelo de dos resultantes longitudinales del apartado 4.2. Las **zonas reales de contacto** describen cómo se coloca y estabiliza el apoyo; las **resultantes equivalentes** simplifican el cálculo del momento sagital. Tres zonas pueden reducirse a dos resultantes para un cálculo concreto, conservando fuerza y momento, aunque esa reducción no describe todo el comportamiento tridimensional.

Tres contactos unilaterales no garantizan por sí solos la restricción de todos los grados de libertad: importan sus normales, fricción, precarga y cierres. Si el cálculo conserva tres reacciones en una dirección y el equilibrio no basta para obtenerlas, se añade compatibilidad de deformaciones; no se reparte la carga a partes iguales sin justificación.

La ventaja buscada al separar zonas es reducir el balanceo y mantener brazos de palanca definidos. Un cambio de forma del miembro puede modificar las presiones y desplazar las resultantes de un apoyo continuo; el efecto debe comprobarse para esa geometría. No se concluye que cualquier contacto grande produzca balanceo ni que uno estrecho lo evite automáticamente.

![Figura 3. Apoyo envolvente, cierre y criterios de diseño. Esquema conceptual propio, sin escala ni indicación de zonas anatómicas concretas.](resources/images/02_apoyo_envolvente.png){#fig:apoyo width=95%}

### Procedimiento 3. Diseña un apoyo completo en CAD

Utiliza un brazalete A del muslo como primera pieza. La figura 3 muestra la función de la envoltura y del cierre; el procedimiento es el mismo para las otras estaciones.

1. **Selecciona la zona.** En el miembro de referencia marca la estación y una banda de 40 mm de anchura axial, inicialmente centrada en ella. Colorea las zonas que requieren alivio. Desplaza o recorta la banda si invade la articulación o una región conflictiva; después actualiza h y a según las resultantes reales.
2. **Extrae el contorno.** Obtén secciones en los dos bordes de la banda. En un miembro cónico no copies el mismo óvalo en ambos extremos. Usa los contornos de la malla o interpolaciones coherentes con las medidas del apartado 2.1.
3. **Reserva el acolchado.** Como primera hipótesis de CAD, utiliza 3 mm de acolchado. Desplaza hacia fuera la superficie de referencia esa distancia y construye sobre ella la cara interior del apoyo. No reduzcas el miembro geométrico para simular presión: la precarga exige un modelo de deformación o un ensayo.
4. **Dibuja el apoyo posterior abierto.** Parte de aproximadamente media envoltura posterior y deja la abertura hacia delante para colocar el miembro. Una media envoltura no es suficiente por sí sola para sujetarlo: dibuja también el cierre anterior. Modifica los extremos para obtener un contorno colocable y compatible con el recorrido del mecanismo.
5. **Asigna un espesor inicial.** Utiliza 3 mm como dimensión inicial de modelado, pendiente de revisar con el material, el proceso y la prueba estructural. Mantén separados espesor del apoyo y espesor del acolchado. No asignes a una pieza impresa el módulo del aluminio de la barra.
6. **Añade una zona lateral para la unión.** Diseña una orejeta o puente que conduzca las fuerzas hacia la pletina. El patrón de tornillos de 30 mm del apartado 5.9 ocupa 54 mm de longitud con las cotas allí propuestas; por tanto, un brazalete de 40 mm necesita prolongar localmente la orejeta o disponer de otro patrón calculado. No coloques taladros fuera del material disponible.
7. **Resuelve bordes y acolchado.** Redondea las aristas exteriores y define cómo termina el acolchado. Para el CAD puede comenzarse con un radio de borde de 2 mm donde el espesor lo permita, revisando que la operación no reduzca en exceso la sección ni invada la piel. Los 2 mm son una cota inicial del ejercicio, no una garantía de contacto adecuado.
8. **Modela las ranuras o anclajes de la correa.** Dibuja su dirección de tracción. Evita cortar la sección que lleva la fuerza de la barra al apoyo y deja espacio al retorno de la cinta y a las herramientas.
9. **Comprueba la colocación.** Separa el cierre en el ensamblaje y verifica que existe una trayectoria para introducir y retirar el miembro. No basta con que las piezas queden bien una vez ensambladas.
10. **Comprueba el movimiento.** Guarda las posturas de referencia y calcula o mide la separación mínima respecto a piezas rígidas del mecanismo. En un CAD con detección continua de interferencias, barre todo el rango; cuatro posturas aisladas pueden pasar por alto una colisión intermedia. Define además un presupuesto de holgura: por ejemplo, 1 mm por fabricación, 1 mm por colocación, 0,5 mm por deformación prevista y 0,5 mm de reserva suman 3 mm de separación nominal entre esas piezas rígidas. Este presupuesto es ilustrativo; sustituye cada término por el del montaje y comprueba la separación en la postura más desfavorable.

![Figura 4. Sección de un brazalete abierto y parámetros que deben acotarse. El modelo representa geometría de contacto, no distribución real de presión.](resources/images/11_casquillo_parametros.png){#fig:cad-apoyo width=95%}

En la figura 4 distingue el contorno corporal, el acolchado, la pared del apoyo y el cierre. La zona de montaje lateral debe formar parte de un camino resistente, no quedar como un saliente unido por una pared arbitrariamente delgada.

### Ejemplo de revisión del espesor de una orejeta

Para decidir si basta con dibujar 3 mm de pared, aísla una orejeta como un pequeño voladizo: longitud libre de 20 mm, anchura de 30 mm y carga transversal de 50 N en su extremo. El anclaje se idealiza como empotramiento. Se adopta únicamente para este cálculo un módulo sintético E_c = 2000 N/mm²; no es una propiedad garantizada de una impresión.

Con t_c como espesor de la orejeta y l_c su longitud libre:

$$I_c=\frac{30t_c^3}{12},\qquad
\delta_c=\frac{50l_c^3}{3E_cI_c},\qquad
\sigma_c=\frac{6\cdot50\cdot l_c}{30t_c^2}.$$

| Espesor de la orejeta | Flecha calculada | Tensión nominal de flexión |
|--:|--:|--:|
| 3 mm | 0,988 mm | 22,22 MPa |
| 4 mm | 0,417 mm | 12,50 MPa |

Si se adopta el objetivo de comparación de 0,5 mm del apartado 7.1, la orejeta de 3 mm necesita revisión y la de 4 mm supera esa comprobación de deformación. **La resistencia sigue necesitando el dato del material.** También puedes reducir la longitud libre, añadir un nervio calculado o llevar la carga a una zona más amplia del apoyo.

Esta idealización no representa toda la envoltura curva ni los taladros de la unión. Úsala para justificar una primera modificación y después comprueba la orejeta real, incluida su transición con el apoyo. No engroses automáticamente toda la pieza si el problema está localizado en ese saliente.

### Procedimiento 4. Dimensiona y coloca las correas

1. **Asigna una función a cada cinta.** En el ejemplo hay un cierre por brazalete. Su función es mantener la colocación y cerrar el camino de reacción cuando la fuerza cambia de sentido; no se le asignan automáticamente los 50 N como tensión de cinta.
2. **Elige una anchura inicial.** Dibuja una cinta de 30 mm en un brazalete de 40 mm. Reserva margen a ambos lados para que la cinta no se salga al regularla. Si ensanchas la cinta, comprueba el espacio de la hebilla y el contacto durante la flexión. Son dimensiones iniciales del montaje geométrico.
3. **Representa el recorrido completo.** Incluye el anclaje fijo, el paso por hebilla o anilla, el retorno y la longitud de solape de cierre. Esta última debe elegirse con datos del producto o un ensayo, no con una longitud universal de velcro.
4. **Calcula la tensión con un diagrama.** Para dos ramales simétricos con tensión T, cada uno a un ángulo $\gamma$ respecto a la dirección de la resultante N_c, se cumple $N_c=2T\cos\gamma$. Si N_c = 50 N y $\gamma=45^\circ$, T = 35,4 N en cada ramal. Es un equilibrio de la pieza aislada, no una fórmula de presión sobre toda la pierna. Si el recorrido real no tiene esa simetría, suma sus vectores.
5. **Calcula la reacción del anclaje.** Una hebilla de retorno puede recibir las fuerzas de dos tramos de cinta. Dibuja ambos antes de dimensionar su eje, ranura o tornillo. No uses la fuerza de un único ramal para todos los anclajes.
6. **Haz repetible la colocación.** Añade una marca en la cinta y otra en el apoyo. Registra la longitud cerrada, el contorno de referencia y, si existe un sensor, la tensión o precarga. Una marca permite repetir una geometría de cierre; no mide por sí sola la presión.
7. **Comprueba apertura y regulación.** Debe ser posible acceder al cierre, regularlo y soltarlo con la estructura montada. Evita que la cola de la cinta entre en las barras cruzadas durante la flexión.

**Entregable del apoyo:** un plano del apoyo y del recorrido de correa, con las zonas de contacto, las cotas de la pared y del acolchado, los anclajes y el sentido de sus fuerzas. Añade una vista del cierre abierto y otra cerrado.

## 4.5. La particularidad del monotutor

La barra lateral no coincide con todas las líneas de acción del contacto. Una fuerza aplicada con excentricidad puede producir flexión o torsión:

$$\mathbf M=\mathbf r\times\mathbf F.$$

Por ejemplo, una fuerza anteroposterior $F_x=50\,\mathrm N$ con desplazamiento mediolateral $e_y=50\,\mathrm{mm}$ genera una contribución local $T_z=-e_yF_x=-2.5\,\mathrm{N\,m}$. El signo depende del convenio. Otras fuerzas pueden compensarla: **no se suma automáticamente $Fe$ como torsión neta de toda la órtesis**. Hay que cortar la barra y estudiar el tramo correspondiente.

Un apoyo rígido que lleve las fuerzas hacia la zona anterior o posterior puede cambiar ese camino. Wang utiliza esta idea para reducir efectos indeseados de la disposición lateral [@wang2018]. La solución se comprueba con el diagrama tridimensional, no solo con una vista sagital.

### Procedimiento 5. Controla la excentricidad del montaje lateral

1. En una sección transversal dibuja el punto donde actúa la resultante de contacto y la línea resistente de la barra.
2. Mide su desplazamiento mediolateral efectivo e_y; no lo sustituyas por el espesor de la pletina. Incluye la posición del miembro, el apoyo y la orejeta.
3. Con F_x = 50 N, compara e_y = 50 mm y 35 mm. Las contribuciones locales en magnitud son 2,5 N·m y 1,75 N·m. La reducción del 30 % solo es válida si conservas F_x y el resto del camino de cargas.
4. Antes de aplicar esa reducción a toda la barra, realiza un corte en el tramo que quieres comprobar y suma las contribuciones de todas las fuerzas situadas a un lado. Identifica el tramo que sigue gobernando.
5. Si acercar la barra provoca interferencias, estudia una orejeta más corta o un apoyo que redistribuya las resultantes. No sacrifiques la movilidad para reducir e_y.

**Decisión:** representa dos alternativas y elige una indicando torsión local, espacio libre y facilidad de montaje. El valor de 2,5 N·m del ejemplo estructural sigue siendo la envolvente prescrita hasta que justifiques otra.

## 4.6. Ajuste: evitar dos extremos

Un cierre demasiado flojo introduce holgura, migración y cambios de alineamiento. Un cierre excesivamente apretado eleva la carga sobre los tejidos. La precarga debe poder repetirse y quedar documentada. El número de vueltas de una correa no es una medida directa de presión; puede utilizarse una marca de longitud como control de colocación, indicando su limitación.

La respuesta depende del conjunto tejido–acolchado–apoyo–correa. Un acolchado grueso y blando puede hacer confortable un contacto puntual y, al mismo tiempo, aumentar el movimiento relativo. Se busca conformabilidad superficial con rigidez suficiente en la dirección funcional. La pretensión puede aumentar la rigidez tangente de un contacto no lineal, pero no se prescribe aumentarla sin comprobar sus efectos sobre el contacto.

### De la curva no lineal a la rigidez que utiliza el modelo

La carga debe llegar al esqueleto a través de apoyo, piel y tejidos blandos. Si una parte importante del desplazamiento se consume en deformar esa interfaz, disminuye el movimiento útil relativo al mecanismo y puede variar su alineamiento. No significa que desaparezca toda la fuerza: el reparto de desplazamientos y la respuesta dinámica cambian.

Representar el contacto mediante una relación $F=f(\delta)$ y un estado de colocación $(\delta_0,F_0)$. Para pequeñas variaciones alrededor de él:

$$F_0=f(\delta_0),\qquad
\Delta F\simeq k_{\mathrm{tan}}\,\Delta\delta,\qquad
k_{\mathrm{tan}}=\left.\frac{dF}{d\delta}\right|_{\delta_0}.$$

La rigidez tangente no es, en general, el cociente $F_0/\delta_0$. Tampoco puede reutilizarse sin comprobarla cuando se cambia la colocación, la amplitud o la dirección de la carga. El contacto puede presentar además histéresis y dependencia de velocidad, que un muelle ideal no representa.

Como ejemplo puramente sintético, con $\delta$ en mm y $F$ en N:

$$F=0.5\delta+0.02\delta^3,\qquad
k_{\mathrm{tan}}=0.5+0.06\delta_0^2.$$

| Estado | $\delta_0$ | $F_0$ | $k_{\mathrm{tan}}$ |
|:--|--:|--:|--:|
| Ajuste 1 | 2 mm | 1,16 N | 0,74 N/mm |
| Ajuste 2 | 6 mm | 7,32 N | 2,66 N/mm |

Para una pequeña variación $\Delta F=0.2\,\mathrm N$, el incremento de deformación linealizado es aproximadamente 0,270 mm en el primer estado y 0,075 mm en el segundo. Son puntos de una curva ilustrativa; **no son precargas recomendadas para una persona**.

![Figura 5. Cambio de rigidez tangente con la precarga. Curva sintética utilizada para explicar la linealización local, sin ajuste a tejidos humanos.](resources/images/08_precarga_no_lineal.png){#fig:precarga width=95%}

La relación con el ejercicio de ancho de banda es directa: una modificación de ajuste puede cambiar $K_m$ o $K_p$, pero ese cambio se mide o se deduce de un modelo justificado antes de introducirlo en la simulación. No se convierte automáticamente una presión en una rigidez.

### Por qué reducir el área no garantiza una interfaz más rígida

En una capa homogénea idealizada de espesor $\ell$, superficie cargada $A$ y ley $\sigma(\varepsilon)$:

$$F=A\sigma(\delta/\ell),\qquad
k_{\mathrm{tan}}=\frac A\ell E_{\mathrm{tan}},\qquad
E_{\mathrm{tan}}=\frac{d\sigma}{d\varepsilon}.$$

A fuerza constante, reducir $A$ aumenta la tensión media y puede cambiar $E_{\mathrm{tan}}$, pero también reduce el factor geométrico $A/\ell$. Por tanto, no basta con decir que la presión sube para concluir que la rigidez global aumenta. Esta idealización ayuda a identificar qué dato falta; no representa la anatomía completa de la pierna.

### Procedimiento 6. Mide o estima la rigidez que introduce el apoyo

Para comparar acolchados sin ensayar personas, fija el apoyo a un sustituto mecánico del miembro y reproduce la misma geometría de cierre. Si deseas aislar el acolchado, ensáyalo además entre piezas cuya deformación puedas despreciar o medir.

1. Aplica una precarga de referencia elegida para el banco y espera el mismo tiempo en todas las repeticiones. Registra carga, desplazamiento y colocación.
2. Aplica varios incrementos y decrementos pequeños alrededor de esa referencia. Por ejemplo, elige incrementos de 2, 4 y 6 N para una primera comparación de materiales en banco; ajusta el intervalo si hay holgura, despegue o una deformación fuera de rango.
3. Mide el desplazamiento del apoyo respecto al sustituto. Si también se deforma el banco, mide o estima su contribución antes de atribuir todo el movimiento al contacto.
4. Representa fuerza frente a desplazamiento para carga y descarga. Obtén una pendiente local; no fuerces una recta sobre todo el ensayo si la curva cambia de pendiente.
5. Repite la colocación tres veces y compara las pendientes. Conserva por separado la dispersión por colocación y la diferencia entre carga y descarga.
6. Introduce el valor en el modelo angular solo después de comprobar unidades. Una pendiente de 3,125 N/mm corresponde a 3125 N/m.

**Ejemplo de cálculo local:** en tres puntos incrementales del mismo tramo de carga se obtienen 2 N a 0,64 mm, 4 N a 1,28 mm y 6 N a 1,92 mm, todos relativos al mismo estado de precarga. La pendiente es 3,125 N/mm. Con dos zonas iguales separadas 160 mm, el apartado 6 da K_s = 40 N·m/rad. Estos datos representan una respuesta sintética de banco.

Si la carga y descarga no coinciden, informa de ello y conserva el modelo lineal únicamente para el intervalo estudiado. La figura 5 ayuda a identificar qué pendiente debes tomar cuando cambia la precarga.

## 4.7. Dirección normal y tangencial de la transmisión

Descomponer la fuerza en la normal local a la piel y en el plano tangencial. Como modelo mínimo de contacto sin acoplamientos:

$$\begin{bmatrix}F_n\\F_t\end{bmatrix}
=\begin{bmatrix}k_n&0\\0&k_t\end{bmatrix}
\begin{bmatrix}\delta_n\\\delta_t\end{bmatrix}.$$

La transmisión tangencial puede ser más deformable que la normal. Hay evidencia experimental de rigidez de interfaz no lineal y dependiente de dirección, pero su relación cuantitativa depende de la región y el montaje. Los resultados de miembro superior no se utilizan como parámetros medidos de esta rodillera [@schiebl2025]. Además, deformación tangencial del tejido y deslizamiento sobre la piel son fenómenos distintos.

Lo decisivo es la dirección de las **fuerzas sobre el miembro**, no que el actuador sea lineal o giratorio. Un actuador lineal puede transmitir cargas mediante apoyos normales a través de una estructura; uno giratorio puede generar cizalladura si las fijaciones o el alineamiento son inadecuados.

Para una fuerza impuesta de módulo $F$, formando ángulo $\beta$ respecto a la normal:

$$F_n=F\cos\beta,\quad F_t=F\sin\beta,\quad
\delta_n=F_n/k_n,\quad\delta_t=F_t/k_t.$$

Si ambas deformaciones están libres, su proyección sobre la fuerza es:

$$\delta_{\parallel}=F\left(\frac{\cos^2\beta}{k_n}+\frac{\sin^2\beta}{k_t}\right),\qquad
k_F=\left(\frac{\cos^2\beta}{k_n}+\frac{\sin^2\beta}{k_t}\right)^{-1}.$$

Con $k_n=6$ y $k_t=2\,\mathrm{N/mm}$, datos sintéticos, una fuerza de 10 N produce 1,67 mm en carga normal y 5 mm en carga tangencial. La orientación cambia la deformación aun manteniendo el módulo de fuerza. Si otras piezas impiden parte del movimiento, aparecen reacciones adicionales y se debe rehacer el modelo con esas restricciones.

![Figura 6. Efecto de la dirección de una fuerza sobre una interfaz anisótropa idealizada. Datos sintéticos y deformaciones libres en ambas direcciones.](resources/images/09_direccion_carga.png){#fig:direccion width=95%}

### Procedimiento 7. Orienta las resultantes y revisa el deslizamiento

1. Dibuja la normal local de cada zona que transmite fuerza. Descompón la resultante en normal y tangencial y anota su ángulo.
2. Con los datos del ejemplo, compara 10 N normales y 10 N tangenciales: las deformaciones son 1,67 y 5 mm. Para $\beta=45^\circ$, calcula $k_F=3$ N/mm y $\delta_{\parallel}=3,33$ mm. La figura 6 representa esta comparación.
3. Si la deformación tangencial domina, revisa el contorno y la orientación del apoyo para que una mayor parte de la carga se transmita por contacto normal. Después vuelve a calcular fuerzas y brazos de palanca.
4. Si necesitas fricción para cerrar el equilibrio, identifica su valor como dato pendiente. En el modelo de Coulomb sin adhesión debe cumplirse $|F_t|\le\mu F_n$ para poder mantener adherencia; satisfacerlo no caracteriza la deformación interna del tejido.
5. No asumas un coeficiente de fricción universal para piel, tejido, acolchado y humedad. Si no está caracterizado, presenta el diseño con ese dato pendiente y comprueba qué sucede al reducirlo en un estudio de sensibilidad.

**Resultado:** un esquema de las normales y fuerzas de cada zona y una decisión geométrica concreta para reducir el movimiento relativo.

## 4.8. Cierre del razonamiento sobre los apoyos

La secuencia para diseñar es: elegir zonas anatómicas y camino de cargas; definir contactos y cierres; comprobar alineamiento durante el movimiento; caracterizar la rigidez alrededor del ajuste; y revisar presión, cizalladura y migración en esas condiciones. Ningún paso se sustituye por apretar más una correa.

Un arnés de descarga de peso corporal permite ilustrar la importancia del camino de cargas: cumple otra función y transmite cargas hacia la pelvis siguiendo un recorrido diferente al del monotutor. No se copia su geometría ni se presupone que la barra de rodilla soporte todo el peso. Evitar una zona anatómica conflictiva elimina una vía concreta de carga, pero no garantiza por sí solo ausencia de riesgo en las restantes zonas de contacto.

### Hoja de decisión del apoyo

| Si observas este problema | Modificación que debes probar primero | Qué debes recalcular o medir |
|:--|:--|:--|
| El apoyo gira o balancea | Separar o reorientar las zonas que estabilizan su orientación | Reacciones, posición de resultantes y movimiento relativo |
| Se pierde contacto al flexionar | Cambiar contorno, posición o recorrido del cierre | Interferencias y reparto de contacto en todo el rango |
| Domina una concentración en el borde | Suavizar transición y revisar cómo llega la carga | Distribución de presión o contacto en banco |
| El cierre permite mucha deformación | Revisar cinta, retorno y anclaje; comparar con uno más rígido | Rigidez del montaje completo bajo el mismo ajuste |
| La fuerza tangencial es elevada | Revisar orientación de los apoyos | Descomposición normal/tangencial y riesgo de deslizamiento |
| La barra necesita mucha torsión | Reducir excentricidad o redistribuir la conexión | Torsión por tramos y espacio libre |

No cambies tres variables a la vez. Compara primero una modificación del apoyo con la misma barra y después una modificación de barra con el mismo apoyo.

# 5. Dimensionamiento de la barra lateral

## 5.1. Qué tomar de las referencias

Clark y Lunsford presentan el diseño de barras ortésicas mediante rigidez de material y geometría de sección. Su aportación útil es separar el efecto de $E$ del de $I$ y comprobar la dirección de flexión; no se copian sus dimensiones ni condiciones de apoyo [@clark1978]. Gerez y Vieira muestran una secuencia de comprobación de barras, contactos y pasadores en una KAFO pediátrica. Su hipótesis de carga completa sobre la órtesis no se traslada a este ejercicio [@gerez2019].

El cálculo que sigue es una **idealización propia de predimensionamiento**, para barras rectas, prismáticas, elásticas y con pequeños desplazamientos. Una barra curva, perforada o con cambios importantes de sección necesita un modelo adicional. El CAD sirve para fijar geometría y uniones; un mapa de tensiones sin cargas ni apoyos justificados no sustituye el equilibrio.

## 5.2. Datos comunes para comparar diseños

| Magnitud | Valor del ejercicio | Interpretación |
|:--|--:|:--|
| Momento sagital $M_y$ | $8\,\mathrm{N\,m}$ | Caso nominal transmitido |
| Momento frontal $M_x$ | $2\,\mathrm{N\,m}$ | Caso adicional de flexión fuera del plano |
| Torsión local $T_z$ | $2.5\,\mathrm{N\,m}$ | Envolvente local por excentricidad |
| Distancia O–A, $h$ | $50\,\mathrm{mm}$ | Articulación a zona próxima de contacto |
| Distancia A–B, $a$ | $160\,\mathrm{mm}$ | Separación entre resultantes de un segmento |
| Longitud por rama, $L=h+a$ | $210\,\mathrm{mm}$ | Se usan dos ramas iguales en el ejemplo |
| Módulo $E$ | $69\,\mathrm{GPa}$ | Propiedad sintética representativa de un aluminio |
| Módulo $G$ | $26\,\mathrm{GPa}$ | Valor redondeado coherente con el anterior |
| Densidad $\rho$ | $2700\,\mathrm{kg/m^3}$ | Solo comparación de masa |

No se asigna una resistencia real a un aluminio sin conocer aleación, estado, fabricación y orientación. Para seleccionar entre alternativas se usan dos **condiciones del ejercicio**, ajenas a una norma de producto: envolvente elástica equivalente inferior a $60\,\mathrm{MPa}$ y giro torsional inferior a $1^\circ$ por rama en el caso definido. El primer límite es un valor admisible del ejercicio, no el límite elástico de una aleación ni una demostración de vida a fatiga.

La envolvente combina conservadoramente los valores anteriores para detectar una sección insuficiente. No representa una historia de carga medida. Si no se dispone de una torsión distribuida mejor estimada, se aplica el máximo local de $2.5\,\mathrm{N\,m}$ a toda la longitud de la rama para obtener una estimación conservadora de su giro.

### Procedimiento 8. Pasa del croquis al modelo de barra

1. Mide las posiciones de las resultantes sobre el CAD final de los apoyos. Usa esas h y a, aunque difieran de las iniciales.
2. Para cada rama separa los casos M_y, M_x y T_z. Dibuja el plano y el eje de cada solicitación. En el caso ilustrativo se utiliza el mismo esquema longitudinal de momentos para la flexión fuera del plano; si tu apoyo reacciona de otra manera, escribe ese nuevo esquema.
3. Fija el material del cálculo. Para comparar las dos pletinas usa E = 69 GPa, G = 26 GPa y densidad 2700 kg/m³, como en la tabla. Para fabricar, sustituye esos datos por los de la aleación y estado seleccionados.
4. Distingue la longitud que participa en cada cálculo. La torsión conservadora se estima hasta B con L = h + a = 210 mm. La masa de 108,9 o 163,3 g de la tabla solo incluye dos ramas prismáticas de esa longitud; no incluye prolongaciones de montaje, tornillos, apoyos ni mecanismo.
5. Si prolongas la rama para el patrón de tornillos o la curvas, actualiza la masa y el modelo resistente de esa zona. No corrijas únicamente el dibujo.

**Pregunta de control:** si cambias h de 50 a 80 mm y mantienes a, la fuerza del par no cambia, pero aumenta la longitud sometida al momento máximo. La misma pletina tendrá menor rigidez angular.

## 5.3. Diagrama de cargas de una rama

En una rama, colocar la articulación en O, la primera resultante en A y la segunda en B. Para equilibrar el momento de O, usar $F_A=+M_0/a$ y $F_B=-M_0/a$ en la dirección transversal del caso. No añadir de nuevo todo el peso corporal a estas fuerzas sin definir una vía de descarga axial.

La magnitud del momento flector es:

$$M(z)=\begin{cases}
M_0, & 0\le z\le h,\\
M_0\dfrac{h+a-z}{a}, & h<z\le h+a.
\end{cases}$$

![Figura 7. Modelo estático de una rama y diagrama de momentos. Las fuerzas mostradas actúan sobre la barra; sobre el miembro tienen signos opuestos.](resources/images/03_modelo_barra.png){#fig:barra width=95%}

Es una viga con dos zonas de transmisión y un momento en el extremo próximo a la rodilla. No equivale a un voladizo empotrado en la piel. Este modelo idealiza las zonas por resultantes puntuales; se revisará la conexión real del apoyo y su extensión finita.

## 5.4. Sección, ejes y tensión normal

Definir $z$ longitudinal, $x$ anteroposterior y $y$ mediolateral. En la sección rectangular, $b$ se orienta según $x$ y $t$ según $y$. Así:

$$A=bt,\qquad I_y=\frac{tb^3}{12},\qquad I_x=\frac{bt^3}{12}.$$

Para una comprobación conservadora de tensión normal en la sección intacta:

$$|\sigma|_{\max}\le\frac{|N|}{A}+\frac{|M_y|b}{2I_y}+\frac{|M_x|t}{2I_x}.$$

En el ejemplo $N=0$. La fuerza axial debe incluirse si el diagrama real la produce. La cara de mayor dimensión no es siempre la que interesa reforzar: aumentar $t$ eleva $I_y$ linealmente, pero $I_x$ con el cubo. Para una pletina de $24\times4\,\mathrm{mm}$, $I_y/I_x=36$.

![Figura 8. Ejes y propiedades de la sección rectangular. Los momentos de área se expresan en mm a la cuarta; para calcular con Pa y m se convierten a m a la cuarta.](resources/images/04_seccion_y_ejes.png){#fig:seccion width=95%}

## 5.5. Rigidez angular de las dos ramas

El modelo anterior permite estimar su deformabilidad mediante la energía de flexión:

$$U=\int_0^{h+a}\frac{M(z)^2}{2EI_y}\,dz
=\frac{M_0^2}{2EI_y}\left(h+\frac a3\right).$$

La rotación en O relativa al segmento rígido idealizado es:

$$\theta_b=\frac{\partial U}{\partial M_0}
=\frac{M_0}{EI_y}\left(h+\frac a3\right).$$

La interpretación es importante: se toma como referencia el segmento que sostiene los contactos A y B. No es la rotación absoluta respecto al suelo. Para dos ramas iguales que se deforman en serie:

$$K_b=\frac{M_0}{\theta_{b,m}+\theta_{b,p}}
=\frac{EI_y}{2(h+a/3)}.$$

Si las ramas son distintas, se suman sus deformabilidades $1/K_{b,m}+1/K_{b,p}$. Esta estimación excluye deformación del mecanismo articular, holguras de los pasadores y cortante transversal; se declaran como limitaciones. No se utiliza $EI/L$ sin explicar qué carga y qué apoyos conducen a esa expresión.

## 5.6. Torsión: usar la constante correcta

Para torsión de Saint-Venant de una barra prismática, con alabeo libre fuera de las zonas de extremo:

$$\phi=\frac{T_z L}{GJ},\qquad
J=\beta bt^3,\qquad
\tau_{\max}=\frac{|T_z|}{\alpha bt^2}.$$

La tabla de coeficientes procede de las soluciones para secciones rectangulares recogidas en las notas del MIT y en el manual de análisis estructural de la USAF [@mitTorsion; @usaf1986].

| $b/t$ | $\alpha$ | $\beta$ |
|--:|--:|--:|
| 4 | 0,282 | 0,281 |
| 6 | 0,299 | 0,299 |

Aquí $J$ es la constante torsional, **no** el momento polar $I_x+I_y$. La aproximación $J\simeq bt^3/3$ es el límite de una pletina muy delgada y sobreestima la rigidez para las secciones de esta tabla. Si el diseño restringe el alabeo o tiene curvaturas y entallas, este modelo local resulta insuficiente.

Como cribado elástico, calcular también:

$$\sigma_{\mathrm{eq,envolvente}}
=\sqrt{\sigma_{\max}^2+3\tau_{\max}^2}.$$

Se combinan máximos que pueden no coincidir en el mismo punto: es una envolvente conservadora de esta sección idealizada. No es un cálculo de fatiga ni de la concentración de tensión en un taladro. En un cálculo detallado, las componentes se combinan en el mismo punto material.

## 5.7. Ejemplo resuelto: más resistencia no siempre resuelve el diseño

| Resultado | $24\times4\,\mathrm{mm}$ | $24\times6\,\mathrm{mm}$ |
|:--|--:|--:|
| $I_y$ | $4608\,\mathrm{mm^4}$ | $6912\,\mathrm{mm^4}$ |
| $I_x$ | $128\,\mathrm{mm^4}$ | $432\,\mathrm{mm^4}$ |
| $J$ | $459,3\,\mathrm{mm^4}$ | $1456,7\,\mathrm{mm^4}$ |
| Tensión normal máxima de la envolvente | $52,08\,\mathrm{MPa}$ | $27,78\,\mathrm{MPa}$ |
| Cortante torsional máximo | $21,77\,\mathrm{MPa}$ | $10,26\,\mathrm{MPa}$ |
| Tensión equivalente de cribado | $64,30\,\mathrm{MPa}$ | $32,98\,\mathrm{MPa}$ |
| Giro torsional por rama | $2,52^\circ$ | $0,79^\circ$ |
| $K_b$, dos ramas, dirección sagital | $1538,48\,\mathrm{N\,m/rad}$ | $2307,72\,\mathrm{N\,m/rad}$ |
| Rotación sagital total bajo $8\,\mathrm{N\,m}$ | $0,298^\circ$ | $0,199^\circ$ |
| Masa de las dos ramas rectas, sin uniones | $108,9\,\mathrm g$ | $163,3\,\mathrm g$ |

La sección de 4 mm no cumple las condiciones del ejercicio de tensión equivalente y torsión. La de 6 mm sí supera este cribado; **aún no queda validada la órtesis**, porque faltan uniones, taladros, cargas reales y validación del apoyo. Si el problema dominante es torsional, estudiar una sección cerrada o redistribuir la carga puede resultar más eficiente que seguir engrosando una pletina; hay que recalcular accesibilidad, volumen y fabricación.

### Procedimiento 9. Selecciona la sección con una tabla de decisiones

1. **Orienta la pletina.** La dimensión b = 24 mm queda en dirección anteroposterior y t en dirección mediolateral. En el CAD muestra una sección con sus ejes, como en la figura 8. No dibujes una pletina de canto y uses los momentos de área de la orientación contraria.
2. **Calcula propiedades en una sola unidad.** Si trabajas en N y mm, usa E = 69000 N/mm² y G = 26000 N/mm², momentos en N·mm y áreas en mm². Si trabajas en SI, convierte todos los momentos de área a m⁴. No mezcles ambos sistemas.
3. **Comprueba flexión biaxial.** Para 24 × 6 mm, la contribución de 8 N·m alrededor de y es 13,89 MPa y la de 2 N·m alrededor de x también es 13,89 MPa. La suma conservadora es 27,78 MPa. Para 24 × 4 mm, las contribuciones son 20,83 y 31,25 MPa: la dirección débil ya tiene un efecto importante.
4. **Comprueba torsión.** Usa J y el coeficiente de cortante de la sección rectangular, no el momento polar. Las figuras 7 y 8 definen el tramo y la sección que estás calculando. La pletina de 4 mm gira 2,52° y la de 6 mm 0,79° por rama bajo la torsión conservadora del ejemplo.
5. **Calcula los dos márgenes del ejercicio.** Para la de 6 mm, 60/32,98 = 1,82 en la envolvente equivalente y 1/0,79 = 1,27 en giro torsional. Ambos deben ser mayores que uno. Estos cocientes son márgenes frente a criterios del ejercicio, no factores de seguridad de una ortesis completa.
6. **Decide según lo que falla.** Si falla flexión alrededor de x, aumentar t es más eficaz que aumentar solo b. Si falla torsión, aumentar t o estudiar una sección cerrada puede ser más útil. Si solo falla masa, no adelgaces antes de revisar qué caso resistente gobierna.
7. **Vuelve a colocarla en el ensamblaje.** La sección elegida debe permitir las separaciones y los taladros previstos. Una sección aceptable aislada puede dejar de serlo en una unión o en un cambio de geometría.

**Elección de referencia:** la pletina 24 × 6 mm es el punto de partida que supera los dos criterios de sección intacta. La de 24 × 4 mm se mantiene como comparación para explicar por qué la selección no puede hacerse solo por masa o flexión sagital.

**Si eliges otra geometría:** utiliza propiedades y fórmulas correspondientes a esa sección. Un tubo rectangular no utiliza los coeficientes de una pletina maciza. Una barra curva tampoco queda validada por conservar la misma área de sección.

## 5.8. Uniones y fabricación

Cada grupo debe definir al menos una unión barra–apoyo o barra–mecanismo. Se requiere un croquis que identifique espesor, diámetros, separaciones, distancias al borde y piezas que transmiten cada fuerza. Para dos tornillos que transmiten un momento mediante un par ideal con separación $s$:

$$F_{\mathrm{tornillo}}=\frac{M}{s}.$$

Con $M=8\,\mathrm{N\,m}$ y $s=30\,\mathrm{mm}$, cada fuerza del par es $266,7\,\mathrm N$. No utilizar los $50\,\mathrm N$ del apoyo como carga de todos los tornillos. Si hay fuerza neta, también se reparte entre ellos y se suma vectorialmente.

Para un tornillo de $d=4\,\mathrm{mm}$ en corte simple y una pletina de $t=6\,\mathrm{mm}$:

$$\tau_{\mathrm{media}}=\frac{F}{\pi d^2/4}=21,22\,\mathrm{MPa},\qquad
p_{\mathrm{aplastamiento}}=\frac{F}{dt}=11,11\,\mathrm{MPa}.$$

Son demandas nominales. Falta compararlas con valores admisibles documentados para tornillo, pletina y apoyo, además de verificar sección neta, desgarro al borde, flexión del tornillo y holgura. El corte doble solo se aplica si el montaje tiene realmente dos planos resistentes. Un cierre que transmite por fricción requiere justificar precarga y fricción; no se combina sin criterio con el modelo de tornillos trabajando a cortante.

Los taladros, ranuras de regulación y transiciones pueden dominar la resistencia a fatiga. Para piezas impresas, indicar orientación, material y proceso; no se les asignan las propiedades de una barra metálica. Si el camino de carga incluye compresión axial relevante, añadir estabilidad frente a pandeo con condiciones de extremo justificadas. Sin carga axial demostrada, el pandeo no es la comprobación principal.

## 5.9. Procedimiento 10. Dibuja y calcula una unión desmontable

Para concretar el ejemplo, diseña una unión entre la pletina y una orejeta de montaje. Se idealiza un grupo de dos tornillos cuyos ejes son mediolaterales; el momento M_y actúa alrededor de esos ejes y se resiste mediante fuerzas cortantes opuestas en el plano de unión. Si tu momento abre las caras de la unión, debes incluir tracción y separación: el modelo siguiente ya no basta.

### Paso A. Fija una geometría que quepa en la pieza

| Elemento | Cota inicial del ejemplo | Qué tienes que comprobar |
|:--|--:|:--|
| Pletina | 24 mm de ancho y 6 mm de espesor | Orientación según x e y |
| Tornillos | Diámetro nominal 4 mm | Producto y material documentados; posición de la rosca |
| Agujeros de paso | 4,5 mm como hipótesis de taller | Holgura compatible con fabricación y juego admisible |
| Separación entre centros | 30 mm en dirección longitudinal | Brazo del par de tornillos |
| Distancia longitudinal de centro a extremo | 12 mm | Longitud mínima de la zona ilustrada: 54 mm |
| Distancia lateral de centro a borde | 12 mm | Patrón centrado en la anchura de 24 mm |

Estas cotas definen una geometría inicial de cálculo. Su suficiencia depende de la dirección de carga, material y modo de fallo; no son una regla universal de distancias al borde. La zona de unión puede necesitar una prolongación de la rama más allá de B y una orejeta más larga que el brazalete.

![Figura 9. Patrón acotado de dos tornillos y fuerzas del par para un momento de 8 N·m. La vista está en el plano de unión; los ejes de los tornillos son perpendiculares a él.](resources/images/12_union_dos_tornillos.png){#fig:union width=95%}

La figura 9 deja ver por qué una separación entre tornillos de 30 mm no es intercambiable con la separación de 160 mm entre apoyos.

### Paso B. Sigue el camino de fuerzas de la unión

1. Aísla la pletina en la zona de unión y aplica M_y = 8 N·m.
2. Calcula las dos fuerzas del par: 8/0,030 = **266,7 N por tornillo**.
3. Si hay una fuerza neta adicional en ese grupo, reparte su contribución y súmala vectorialmente a la debida al momento. Para un patrón simétrico de tornillos equivalentes, la fuerza directa es R/n y la contribución del momento en el plano tiene módulo $M r_i/\sum_j r_j^2$, con dirección tangente alrededor del centro del grupo. Para dos tornillos separados s se recupera M/s [@barrett1990].
4. Identifica los planos de corte. El ejemplo utiliza corte simple y la sección nominal circular de 4 mm; si la rosca atraviesa el plano de corte, usa el área resistente apropiada del tornillo elegido en vez de la del vástago completo.
5. Calcula por separado cada pieza. Con 266,7 N, la presión nominal de aplastamiento es 11,11 MPa en la pletina de 6 mm. Si la orejeta solo tiene 4 mm, en ella resulta **16,67 MPa**. La suficiencia de una pieza no valida la otra.

### Paso C. Comprueba qué modo de fallo falta

Además de cortante del tornillo y aplastamiento, añade estas filas a tu hoja:

| Comprobación | Cómo preparar el cálculo | Qué puede obligarte a cambiar |
|:--|:--|:--|
| Desgarro hacia el borde | Identifica el borde en la dirección de cada fuerza y el ligamento desde el agujero | Distancia al borde, espesor o anchura de la orejeta |
| Sección neta | Corta por los taladros y calcula la sección que queda para la solicitación presente | Patrón, anchura y sección local |
| Flexión de tornillo o separación de caras | Dibuja excentricidad y apoyo real de las piezas | Separadores, ajuste de caras y tipo de unión |
| Rosca o inserto | Comprueba dónde está anclado y su longitud de acoplamiento | Material, inserto, tuerca o diámetro |
| Repetición de cargas | Localiza taladros y transiciones sometidos a variación de tensión | Geometría y estudio de fatiga posterior |

Como comprobación nominal del ligamento en corte, si el centro está a e = 12 mm del borde **en la dirección de F**, con agujero d_h = 4,5 mm y espesor t = 6 mm, el área idealizada de dos planos es $A_{\mathrm{desgarro}}=2t(e-d_h/2)=117$ mm². Bajo 266,7 N, la demanda media es 2,28 MPa. Es una idealización para detectar una geometría claramente insuficiente; no sustituye los valores admisibles ni el efecto local del agujero.

### Paso D. Haz que se pueda montar

Dibuja cabeza, tuerca, arandelas y espacio de herramienta. Elige la longitud después de sumar espesores y consultar el tornillo y la tuerca reales. No ocultes tornillos bajo el acolchado sin resolver acceso, protección y sustitución. Define cómo se evita el aflojamiento; no inventes un par de apriete sin conocer los elementos de unión y sus condiciones.

**Decisión de referencia:** conserva inicialmente el patrón de dos tornillos de 4 mm separados 30 mm y la pletina de 6 mm. Si falta espacio, rediseña la orejeta o el patrón y repite F = M/s. No reduzcas s manteniendo sin cambio la fuerza de 266,7 N.

## 5.10. Procedimiento 11. Revisa fabricación e integración

1. Prepara una vista explotada y una secuencia de montaje: mecanismo, ramas, uniones, apoyos, acolchado y cierres.
2. Lista las operaciones: corte, taladrado, acabado de bordes, fabricación de apoyos y colocación de anclajes. Indica qué cotas necesitan ajuste y cuáles solo definen el contorno.
3. Si imprimes apoyos, registra material, orientación, perímetros o estructura interna y zonas macizas alrededor de los anclajes. Usa esos datos para reproducir el ensayo; no transfieras directamente una resistencia de probeta a una orejeta con taladros.
4. Comprueba el orden de montaje. Debes poder introducir la herramienta y retirar una pieza sin desmontar una unión que quede inaccesible después.
5. Mueve la articulación por todo el rango, con cierres y tornillos representados. Comprueba que ninguna cinta o prolongación entre en las barras cruzadas.
6. Actualiza la lista de piezas y la masa con las prolongaciones reales. Conserva aparte la masa idealizada de las dos pletinas para comparar con la tabla del apartado 5.7.

**Salida de este bloque:** planos de barra, apoyo y unión; lista de piezas; hoja de cálculo resistente y secuencia de montaje.

# 6. Ejercicio de rigidez en serie y ancho de banda

## 6.1. Fundamento y alcance del modelo

La tesis de Belda Lois (2009) combina la rigidez dinámica del dispositivo con los contactos en serie (ecuación 2.9) y muestra la pérdida de eficacia en torno a 4 Hz (figuras 2.14–2.15). El ejercicio conserva esa idea y la adapta a una cadena de rodilla con interfaces de muslo y pierna y flexión de la barra [@belda2009].

**No se reproducen los parámetros ni la curva original de supresión del temblor.** Para obtener una respuesta dinámica bien definida se introduce un elemento viscoso ideal de ensayo con coeficiente $c$. Este elemento solo sirve como referencia matemática de transmisión; no se pide diseñar un amortiguador ni se afirma que el monotutor vaya a llevarlo. Tampoco se calcula el ancho de banda de un controlador o del sistema neuromuscular.

Una cadena formada exclusivamente por muelles ideales no tiene por sí sola una frecuencia de corte. Al añadir una ley dinámica de referencia se puede preguntar qué fracción del par previsto llega realmente a transmitirse.

## 6.2. De rigidez lineal a rigidez angular

En un segmento, sean $k_1$ y $k_2$ las rigideces lineales tangentes de las dos zonas de apoyo en la dirección de las fuerzas del par. Para una pequeña rotación relativa $\theta_s$ y dos fuerzas opuestas $F$:

$$\delta_1=F/k_1,\quad \delta_2=F/k_2,\quad
\theta_s\simeq\frac{\delta_1+\delta_2}{a}.$$

Se suman las magnitudes porque las deformaciones tienen sentidos opuestos. Así:

$$K_s=\frac{M}{\theta_s}
=\frac{a^2}{1/k_1+1/k_2}.$$

Para dos zonas iguales, $K_s=ka^2/2$. Con $a=0.16\,\mathrm m$ y $k=3125\,\mathrm{N/m}$ se obtiene $K_s=40\,\mathrm{N\,m/rad}$. Si $a$ pasa a $0.20\,\mathrm m$, con el mismo $k$, $K_s$ pasa a $62.5\,\mathrm{N\,m/rad}$. Aumentar la separación reduce fuerzas y mejora la rigidez angular, pero queda limitado por anatomía, longitud, migración y espacios de movimiento.

Estas expresiones presuponen contacto mantenido, sin deslizamiento y linealización alrededor de un ajuste concreto. Los $k$ de un modelo no lineal de contacto como el de Silva no se introducen directamente como si fueran rigideces lineales en N/m: se debe obtener su derivada local y comprobar las unidades [@silva2010].

## 6.3. Deformabilidad equivalente de interfaces y barra

Sean $K_m$ y $K_p$ las rigideces angulares equivalentes de las interfaces de muslo y pierna. $K_b$ ya incluye ambas ramas. Para la misma coordenada angular y el mismo par:

$$\frac1{K_e}=\frac1{K_m}+\frac1{K_b}+\frac1{K_p}.$$

Los contactos dentro de un segmento se han reducido primero a $K_m$ o $K_p$ mediante la geometría del par. Después se combina la deformabilidad de ambos segmentos con la de la barra. No se suman directamente N/m con N m/rad.

![Figura 10. Cadena angular idealizada. Los bloques elásticos representan deformaciones en serie; c es el elemento viscoso de ensayo. No es un esquema de fabricación de la rodillera.](resources/images/05_modelo_serie.png){#fig:serie width=98%}

En la figura 10, K_b ya representa las dos ramas. Si añades de nuevo una rigidez de barra por cada segmento al mismo circuito, contarás dos veces su deformación. Etiqueta los elementos de tu cálculo con el mismo convenio que el esquema.

## 6.4. Deducción de la función de transmisión

Imponer una velocidad angular relativa de ensayo $v(t)=\dot\theta(t)$. La rotación se reparte entre la deformación elástica y el elemento viscoso:

$$\theta=\frac{\tau}{K_e}+\theta_c,\qquad
\tau=c\dot\theta_c.$$

Derivando y sustituyendo:

$$v=\frac1{K_e}\dot\tau+\frac\tau c
\quad\Longrightarrow\quad
\frac c{K_e}\dot\tau+\tau=cv.$$

Con condiciones iniciales nulas:

$$H(s)=\frac{\tau(s)}{c\,v(s)}
=\frac1{1+(c/K_e)s}.$$

El denominador de la normalización es el par ideal si la transmisión fuera rígida, $\tau_{\mathrm{ideal}}=cv$. La constante de tiempo y la frecuencia de corte a $-3.01\,\mathrm{dB}$ son:

$$T_c=\frac c{K_e},\qquad
f_c=\frac{K_e}{2\pi c}.$$

Para una frecuencia $f$:

$$|H(j2\pi f)|=\frac1{\sqrt{1+(f/f_c)^2}},\qquad
\varphi=-\arctan(f/f_c).$$

Comprobar dimensiones: $c$ se expresa en N m s/rad, $K_e$ en N m/rad y $T_c$ en segundos. Un valor de $|H|=0.43$ significa que se transmite el 43 % de la amplitud del **par viscoso ideal de ese ensayo**, no que el usuario reduzca un 43 % su esfuerzo.

## 6.5. Comparación de cuatro casos

Tomar $c=2\,\mathrm{N\,m\,s/rad}$. Los valores de interfaz son sintéticos y no constituyen objetivos clínicos.

| Caso | Barra | $K_m$ | $K_p$ | Cambio investigado |
|:--|:--|--:|--:|:--|
| A | $24\times4\,\mathrm{mm}$ | 40 | 60 | Referencia con interfaz flexible |
| B | $24\times6\,\mathrm{mm}$ | 40 | 60 | Reforzar únicamente la barra |
| C | $24\times4\,\mathrm{mm}$ | 400 | 600 | Mejorar únicamente interfaces |
| D | $24\times6\,\mathrm{mm}$ | 400 | 600 | Mejorar ambos elementos |

Las rigideces de interfaz de la tabla se expresan en N m/rad. El aumento por diez es un experimento numérico de sensibilidad; no se afirma que pueda obtenerse añadiendo apriete o mediante un material concreto.

### Resultados para comprobar tus cálculos

| Caso | $K_e$ (N m/rad) | $f_c$ (Hz) | $\|H\|$ a 4 Hz | Fase a 4 Hz |
|:--|--:|--:|--:|--:|
| A | 23,63 | 1,881 | 0,4255 | $-64,82^\circ$ |
| B | 23,75 | 1,890 | 0,4272 | $-64,71^\circ$ |
| C | 207,61 | 16,521 | 0,9719 | $-13,61^\circ$ |
| D | 217,39 | 17,299 | 0,9743 | $-13,02^\circ$ |

![Figura 11. Ganancia normalizada y fase para cuatro combinaciones de rigidez. Simulación analítica con datos sintéticos.](resources/images/06_ancho_banda.png){#fig:banda width=90%}

La barra de 6 mm aumenta su rigidez sagital un 50 %, pero el ancho de banda de A a B solo crece aproximadamente un 0,51 % porque dominan las interfaces. Esto no elimina la necesidad de reforzarla: la barra de 4 mm incumple el cribado torsional. **Resistencia local y transmisión dinámica responden a comprobaciones distintas.**

El caso C transmite bien en este modelo escalar, pero mantiene la barra insuficiente frente a torsión. El caso D satisface los criterios calculados del ejercicio. Sigue siendo un diseño preliminar, no una validación funcional sobre una persona.

### Procedimiento 12. Reproduce los casos y decide dónde mejorar

Abre MATLAB en la carpeta de la guía. El archivo incluido es una **función**, no un conjunto de instrucciones que debas pegar línea a línea.

```matlab
R0 = calcular_monotutor();
disp(R0.estructura)
disp(R0.union)
disp(R0.dinamica)
```

La salida `resultados` contiene tablas y gráficas. Empieza por comprobar en la tabla estructural que las dos secciones no tienen la misma torsión y que la pletina de 4 mm incumple los criterios del ejercicio.

1. **Calcula a mano la rigidez angular de un segmento.** Para k_1 = k_2 = 3125 N/m y a = 0,16 m, obtienes K_m = 40 N·m/rad. Para K_p = 60 con la misma separación y dos contactos iguales se necesita k = 4687,5 N/m. Son dos entradas distintas, no dos nombres del mismo contacto.
2. **Comprueba el caso A.** Suma 1/40 + 1/1538,48 + 1/60. Su inverso es K_e = 23,63 N·m/rad y la frecuencia de corte es 1,881 Hz.
3. **Calcula quién domina la deformación.** En A, las fracciones de deformabilidad son aproximadamente 59,1 % en muslo, 1,54 % en barra y 39,4 % en pierna. Una mejora aislada de barra solo puede actuar directamente sobre esa contribución pequeña.
4. **Separa resistencia de transmisión.** Usa A–B para estudiar el refuerzo de barra y A–C para estudiar interfaces. No elijas C solo por su buena transmisión: conserva la pletina que falla torsión.
5. **Comprueba la coherencia estática de la linealización.** Bajo 8 N·m, el giro elástico total aproximado M/K_e es 19,4° en A y 2,11° en D. El primero obliga a revisar el modelo de pequeñas deformaciones y el estado de ajuste. La respuesta sinusoidal de 2° no demuestra que esa misma rigidez describa todo el caso estático.
6. **Relaciona la mejora numérica con una pieza.** Si propones subir K_m, identifica si cambias contorno, posición, cierre, acolchado o varios elementos. Conserva el valor como hipótesis hasta obtenerlo por un modelo o ensayo; apretar más no equivale por definición a multiplicar la rigidez por diez.

### Cambia un parámetro sin perder la trazabilidad

Para separar los apoyos hasta 200 mm conservando las rigideces lineales de cada contacto, actualiza también K_m y K_p con el cuadrado de la separación:

```matlab
R0 = calcular_monotutor();
p = struct();
p.a = 0.20;
factor = (p.a / R0.parametros.a)^2;
p.Km = R0.parametros.Km * factor;
p.Kp = R0.parametros.Kp * factor;
p.carpeta_salida = fullfile(pwd, 'resultados_a200');
R200 = calcular_monotutor(p);
```

**Qué debes observar:** las fuerzas bajan de 50 a 40 N y las rigideces de interfaz aumentan por 1,5625, pero la longitud hasta B pasa de 210 a 250 mm. Por ello, cambian también torsión, masa y rigidez de barra. La mayor separación no es una mejora sin coste geométrico.

Para estudiar el efecto de duplicar el elemento viscoso de ensayo:

```matlab
p = struct('c', 4, ...
           'carpeta_salida', fullfile(pwd, 'resultados_c4'));
Rc4 = calcular_monotutor(p);
```

La frecuencia de corte se reduce a la mitad con K_e constante. Este cambio pertenece al ensayo matemático; no convierte al elemento viscoso en una pieza que debas fabricar.

**Si cambias b o t:** actualiza también los coeficientes `alpha` y `beta`. El programa conserva dos secciones y cuatro casos; introducir otras dimensiones con los coeficientes originales produce resultados que no corresponden a la nueva geometría. Para tus primeros cambios utiliza h, a o los valores de interfaz conservando las dos secciones documentadas.

**Resultado que debes interpretar:** la figura 11 muestra transmisión normalizada. Un módulo de 0,9743 no significa que se reduzca un 97,43 % el esfuerzo del usuario: describe el par transmitido respecto al par ideal del ensayo.

## 6.6. Respuesta temporal y criterio funcional del ensayo

Para $\theta(t)=A\sin(2\pi ft)$, con $A=2^\circ=0.03491\,\mathrm{rad}$ y $f=4\,\mathrm{Hz}$:

$$\tau_{\mathrm{ideal}}(t)=cA(2\pi f)\cos(2\pi ft).$$

Su amplitud es $1.755\,\mathrm{N\,m}$. En régimen permanente:

$$\tau(t)=cA(2\pi f)|H|\cos(2\pi ft+\varphi).$$

Se obtienen aproximadamente $0.747\,\mathrm{N\,m}$ en A y $1.710\,\mathrm{N\,m}$ en D. La figura muestra régimen permanente; no una integración que arranque con par nulo.

![Figura 12. Respuesta de par a 4 Hz. La amplitud se reduce y aparece retraso respecto al par viscoso ideal. Datos sintéticos.](resources/images/07_respuesta_temporal.png){#fig:temporal width=95%}

Como objetivo de este ensayo, exigir $|H(4\,\mathrm{Hz})|\ge0.90$. Despejando:

$$K_e\ge\frac{c\,2\pi f}{\sqrt{1/0.90^2-1}}
\simeq103.79\,\mathrm{N\,m/rad}.$$

Este objetivo a 4 Hz se elige para comparar con el problema de transmisión de la tesis; no representa la frecuencia fundamental de marcha ni un requisito clínico de la rodillera. La amplitud y la frecuencia del ensayo deben ajustarse si se usa otro modelo.

### Preguntas y respuestas orientativas

1. **¿Por qué reforzar la barra apenas mejora A?** Su deformabilidad es pequeña frente a las de ambas interfaces. Calcular las tres contribuciones $1/K_i$ para demostrarlo.
2. **¿Por qué duplicar c reduce el ancho de banda?** El par viscoso ideal requerido crece, pero la rigidez transmisora no cambia; $f_c$ es inversamente proporcional a $c$.
3. **¿Basta con un acolchado más rígido?** No se puede inferir del modelo. Hay que comprobar forma, área, presión, deslizamiento y rigidez del conjunto bajo el mismo ajuste.
4. **¿Puede sumarse directamente el factor cuatro de la tesis?** No. Allí cambia la topología de restricciones de su modelo. Para rodilla hay que derivar la nueva geometría y conservar su movilidad. No se incorpora una barra rígida que cruce y anule la articulación.
5. **¿Este H es la curva de supresión de temblor de la tesis?** No. Es transmisión de un par de referencia; la respuesta articular completa exigiría además la dinámica del miembro y del mecanismo.
6. **¿La interfaz lineal sigue siendo válida para el momento estático de 8 N m?** No necesariamente. Por ejemplo, $8/40=0.20\,\mathrm{rad}$ implica unos $11.5^\circ$ de deformación angular en el muslo: obliga a revisar la aproximación de pequeños movimientos y la rigidez tangente. El ensayo sinusoidal de 2° tiene un nivel de carga distinto.

El archivo `calcular_monotutor.m` realiza las cuentas estructurales, genera las gráficas y exporta tablas CSV. Utilízalo para modificar parámetros y estudiar sus efectos. Comprueba un caso a mano y explica las consecuencias de cada cambio; la interpretación de las hipótesis forma parte del ejercicio.

### Procedimiento 13. Convierte el objetivo dinámico en una exigencia de interfaz

Para el ensayo de 4 Hz y c = 2 N·m·s/rad, el criterio de amplitud del 90 % exige K_e ≥ 103,79 N·m/rad. No basta con indicar que buscas una interfaz «rígida»: calcula qué rigidez falta.

Si mantienes la barra 24 × 6 mm y K_p = 600 N·m/rad, despeja:

$$K_m\ge\left(\frac1{103.79}-\frac1{2307.72}-\frac1{600}\right)^{-1}
\simeq132.7\ \mathrm{N\,m/rad}.$$

Es el mínimo matemático del modelo bajo esas entradas, no un valor medido. Para dos contactos iguales y a = 0,16 m corresponde a k = 2 K_m/a² ≈ 10370 N/m = 10,37 N/mm por zona.

Haz primero una comprobación de posibilidad: si mantienes K_p = 60 N·m/rad, incluso un muslo infinitamente rígido y la barra de 6 mm solo permiten K_e ≈ 58,48 N·m/rad. **En ese caso no se alcanza el objetivo mejorando solo el muslo.** Tendrás que mejorar también la pierna o revisar el objetivo del ensayo.

Para la respuesta temporal utiliza el mismo caso y las mismas unidades. La figura 12 muestra el par en régimen permanente: anota tanto su amplitud como el desfase. No compares solo el valor máximo de dos curvas si corresponden a frecuencias o amplitudes de entrada diferentes.

# 7. Validación y cierre del diseño

El informe debe separar lo que está calculado, lo que se ha observado y lo que queda por comprobar. La propuesta mínima de verificación contiene:

| Comprobación | Procedimiento posible | Qué permite concluir |
|:--|:--|:--|
| Equilibrio | Rehacer fuerzas y momentos en una postura | Coherencia del camino de cargas |
| Rigidez de barra | Ensayo de momento conocido y giro medido en banco | deformabilidad de barra y conexiones del montaje |
| Rigidez de apoyo | Sustituto mecánico con carga–desplazamiento alrededor de una precarga | Rigidez local del montaje ensayado, no de tejido humano |
| Migración y alineamiento | Marcadores sobre maniquí y apoyo al mover el mecanismo | Movimiento relativo en esas condiciones |
| Distribución de presión | Si hay sensores, calibrar y documentar superficie, repetibilidad y carga | Distribución normal medida; no seguridad tisular por sí sola |
| Uniones | Cargas nominales, propiedades documentadas y revisión de borde/sección neta | Suficiencia del modelo preliminar de la unión |

Si se calcula $K_s$ experimentalmente, usar la pendiente local $dM/d\theta$ alrededor de un estado de ajuste y especificar rango y dirección. Si se pretende caracterizar comportamiento dinámico, también hacen falta amplitud, frecuencia, fase e histéresis; una pendiente estática no describe toda la viscoelasticidad.

Para cerrar el trabajo, compara dos alternativas de barra y al menos una modificación del apoyo. Justifica tu decisión final e identifica una limitación material que pueda cambiarla. Si los resultados muestran que el diseño necesita revisión, explica qué modificarías y cómo lo comprobarías. Una representación sin errores en el CAD no demuestra por sí sola la validez mecánica del montaje.

## 7.1. Procedimiento 14. Verifica una pieza cada vez

Utiliza un sustituto del miembro y un montaje que permita identificar dónde se produce cada desplazamiento. Los números de la tabla siguiente son **objetivos de comparación del ejercicio en banco**; no sustituyen requisitos de un producto destinado a personas.

| Ensayo | Cómo prepararlo | Qué registrar | Decisión práctica |
|:--|:--|:--|:--|
| apoyo estructural | Carga de 50 N entre su zona resistente y el sustituto rígido, aislando en lo posible cinta y acolchado | Deformación del apoyo y de su orejeta | Como objetivo inicial, limitarla a 0,5 mm; si la supera, revisar espesor, nervio o camino de cargas |
| Unión | Aplica el par del caso con las piezas reales o su sustituto de banco | Giro relativo, desplazamiento y estado de taladros/cierre | Si hay movimiento por juego, resolverlo antes de atribuirlo a elasticidad de barra |
| Apoyo completo | Montaje con acolchado y correa, en la misma marca de ajuste | Curva local fuerza–desplazamiento, carga y descarga | Obtener k y revisar su dependencia del ajuste |
| Recolocación | Desmonta y coloca tres veces el mismo apoyo | Rigidez y posición de las referencias | Si la variación de k supera un 20 % como criterio del ejercicio, revisar cómo se controla la colocación |
| Movimiento del ensamblaje | Recorrido completo del mecanismo sobre la referencia | Separación mínima y cambios de posición | Cualquier intersección rígida requiere rediseño; sin intersección aún debe justificarse la holgura de fabricación |
| Migración | Marca apoyo y sustituto; repite diez ciclos lentos del rango disponible | Cambio de distancia entre marcas | Usa 2 mm de desplazamiento acumulado como señal de revisión del ejercicio, documentando cómo lo mides |

Para cuantificar la variación de tres rigideces puedes usar $(k_{\max}-k_{\min})/\bar{k}$. Mantén ese mismo indicador al comparar diseños. Los diez ciclos propuestos permiten detectar un problema inmediato de colocación; no son un ensayo de durabilidad ni de fatiga.

Si no dispones de banco, entrega el esquema del ensayo, la posición de la carga, la medida necesaria y la resolución que pedirías al instrumento. No rellenes una tabla de resultados experimentales con valores calculados.

## 7.2. Procedimiento 15. Cierra la revisión con acciones concretas

1. Reúne en una sola tabla las cotas elegidas, fuerzas de apoyo, áreas supuestas, sección, unión y rigidez.
2. Marca cada dato como **prescrito**, **medido**, **calculado** o **pendiente**. Por ejemplo: 8 N·m está prescrito; el área efectiva puede seguir pendiente; 32,98 MPa es un cálculo de sección intacta; la resistencia del apoyo no se deduce de él.
3. Si falla una condición, indica la pieza que cambiarás y el cálculo que debes repetir. «Mejorar comodidad» no identifica una modificación; «aumentar la anchura axial de A de 40 a 50 mm y comprobar su contacto a 90°» sí describe una alternativa verificable.
4. Actualiza el CAD después del cálculo y vuelve a comprobar movimiento y montaje. No entregues la sección calculada de 6 mm con un modelo que conserve 4 mm.
5. Conserva una alternativa descartada y explica qué criterio incumplía. En el ejemplo, 24 × 4 mm se descarta por tensión equivalente y torsión, aunque su masa sea menor.

### Ejemplo de decisión final argumentada

«Se selecciona provisionalmente la pletina 24 × 6 mm, con h = 50 mm y a = 160 mm, porque la sección intacta cumple los límites del ejercicio: 32,98 MPa y 0,79° por rama. Cada resultante de apoyo es de 50 N. Se dibujan cuatro brazaletes con cierre anterior y una unión de dos tornillos separados 30 mm, cuya demanda nominal es 266,7 N por tornillo. La comprobación de la orejeta y los datos del tornillo siguen pendientes. El caso dinámico D se utiliza como objetivo de rigidez de interfaz y no como un resultado experimental obtenido por el CAD».

Esta conclusión distingue qué está resuelto y qué datos faltan sin convertir el diseño preliminar en una validación completa.

# 8. Entrega y criterios de evaluación

La rúbrica de la actividad distribuye la valoración de la siguiente manera:

| Criterio | Peso |
|:--|--:|
| Cargas | 15 % |
| Apoyos | 25 % |
| Barra y unión | 25 % |
| Rigidez y respuesta dinámica | 25 % |
| Verificación y reproducibilidad | 10 % |

Todos los criterios se puntúan de 0 a 10. El peso de esta actividad en la nota de la asignatura se establece en su sistema general de evaluación.

El informe debe permitir seguir el razonamiento desde los requisitos hasta la decisión final. Incluye:

1. El camino de cargas y los diagramas de cuerpo libre, con unidades y convenios de signo.
2. Los croquis acotados de los apoyos y de la barra, y la justificación del contacto, el cierre y el ajuste.
3. La comparación de dos secciones y la comprobación de al menos una unión.
4. El cálculo de la rigidez equivalente y la interpretación de la ganancia, la fase y la respuesta temporal.
5. Una revisión del diseño y un plan de comprobación que distinga resultados calculados, observaciones y aspectos pendientes de validar.

El enunciado y la plantilla de informe se encuentran en `practica_alumnado.md`; los criterios detallados, en `rubrica_sakai.md`. El archivo `calcular_monotutor.m` permite reproducir las cuentas estructurales y las gráficas. Consulta también las figuras y las lecturas asociadas para documentar tus decisiones.

## 8.1. Revisión final antes de entregar

| Elemento de la entrega | Debe poder encontrarse sin interpretar el dibujo a ojo |
|:--|:--|
| Conjunto | Articulación móvil, dos ramas y cuatro estaciones de apoyo identificadas |
| Geometría de apoyos | Contornos, anchura, espesores, zonas de alivio y cierre abierto/cerrado |
| Cotas funcionales | h y a por segmento, excentricidad y rango de movimiento |
| Barra | Sección orientada, longitud real y zonas de taladro |
| Unión | Tornillos, agujeros, separaciones, distancias a borde y superficies que transmiten carga |
| Cálculos | Fuerzas de par, presión media supuesta, flexión, torsión y demanda de unión |
| Dinámica | Origen de K_m y K_p, combinación en serie y comparación de casos |
| Verificación | Comprobaciones de movimiento, montaje y ensayo propuesto o realizado |

La calidad del diseño se reconoce porque otra persona puede reconstruir el camino de cargas, repetir los cálculos y localizar qué pieza modificaría si cambia un requisito. El número de detalles visuales del CAD no sustituye esa trazabilidad.

# Referencias

::: {#refs}
:::
