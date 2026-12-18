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
