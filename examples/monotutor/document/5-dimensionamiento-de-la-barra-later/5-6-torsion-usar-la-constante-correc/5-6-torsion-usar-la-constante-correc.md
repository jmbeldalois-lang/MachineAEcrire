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
