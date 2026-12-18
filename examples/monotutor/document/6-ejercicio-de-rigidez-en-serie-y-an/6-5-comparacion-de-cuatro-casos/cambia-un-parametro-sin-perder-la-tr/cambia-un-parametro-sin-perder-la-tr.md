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
