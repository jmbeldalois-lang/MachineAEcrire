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
