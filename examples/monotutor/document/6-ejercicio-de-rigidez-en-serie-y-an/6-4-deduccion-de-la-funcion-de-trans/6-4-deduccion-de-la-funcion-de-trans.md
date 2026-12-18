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
