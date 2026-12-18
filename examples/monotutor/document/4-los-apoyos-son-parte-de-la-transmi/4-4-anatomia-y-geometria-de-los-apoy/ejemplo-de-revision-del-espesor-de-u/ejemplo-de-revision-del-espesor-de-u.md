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
