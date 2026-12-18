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
