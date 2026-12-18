# Diseño: ENTRE MENTES

Dirección «Láminas de flora nativa» (17-12-2026), con la portada convertida en enredadera el mismo día y la paleta de la marca del centro desde el 18-12-2026. Todo cambio de diseño parte de aquí; se cambia a propósito.

## Idea

El centro como flora nativa chilena dibujada al estilo de las láminas coloreadas a mano del Atlas de Claudio Gay. En la portada, un tallo de enredadera serpentea y en cada curva florece un medallón circular, uno por tipo de atención; la persona toca el suyo para encontrar a quien la puede atender. El tallo termina en el botón de WhatsApp y vuelve a brotar al comienzo de cada sección. Se evita lo típico del rubro (foto de banco de alguien sonriendo, tarjetas redondeadas) y todo lo cursi o new age.

## Sistema

- **Paleta de la marca**, sacada de las imágenes de su Instagram (@entrementesrancagua): crema `--crema` (fondo), petróleo `--petroleo` (títulos, texto y secciones oscuras; la barra y el pie en `--petroleo-hondo`), verde azulado `--verde-azulado` (botones, en forma de píldora con `--radio-pildora`, como en el Instagram), menta `--menta` (portada y «Cómo empezar»; los medallones de la portada van en crema para destacar sobre ella), verdes salvia en hojas y tallos, y coral `--coral` como acento escaso (borde del aviso de crisis).
- **Regiones:** la página es crema; `.menta` y `.oscuro` cambian el fondo de una sección entera. Los componentes usan solo `--fondo`, `--texto`, `--texto-suave`, `--hilo`, `--foco` y `--accion`, que cada región redefine: así un mismo componente sirve en crema y en petróleo.
- **Una planta y un pigmento por tipo de atención**, con el mismo significado en toda la página:
  - Adultos: amancay (*Alstroemeria aurea*), amarillo `--amancay`.
  - Niños y adolescentes: azulillo (*Pasithea caerulea*), azul `--azulillo`.
  - Parejas y familias: chilco (*Fuchsia magellanica*), magenta `--chilco`. Su opción está sacada de la portada por ahora (comentada en `index.html`) hasta confirmar si el centro las atiende; el pigmento sigue en los perfiles de ejemplo.
- **Acción principal** (escribir por WhatsApp): botón verde azulado con texto menta sobre fondos claros, y crema con texto petróleo sobre petróleo. Un botón principal por pantalla; el resto es de contorno.
- **Enredadera:** cada opción es una rama (`.rama`) con su tramo de tallo (`.tallo`, un SVG que se estira con la fila y mantiene el grosor del trazo), un medallón crema con filete interior y hojas que asoman por detrás, y el texto al lado. Los medallones alternan izquierda y derecha en escritorio; en celular el tallo baja por la izquierda. La opción elegida engrosa el filete con su pigmento.
- **Plantas:** dibujadas en capas de color plano (sin sombras ni degradados). Sin su nombre escrito: no aporta a quien busca ayuda.
- **Brotes (`.brote`):** el tallo que reaparece al comienzo de las secciones, para que la enredadera recorra la página.
- **Tipos:** Alegreya para títulos (serif de trazo caligráfico, orgánica); Alegreya Sans para el texto, a 18 px porque sus letras son chicas para su tamaño.
- **Hilos de 1 px** separan filas y bloques en vez de tarjetas con relleno.
- **Escena:** alguien en el celular, a menudo con algo de inquietud. Por eso los colores son cálidos y calmos, hay poco movimiento y los textos son cortos y directos.

## Reglas

- Ningún color escrito a mano fuera de `scss/_tokens.scss`.
- No usar etiquetas pequeñas encima de los títulos, ni números de sección (salvo los pasos de «Cómo empezar», donde el orden importa).
- Nada inventado: sin testimonios, cifras, títulos ni fotos de personas que no existan. Lo de ejemplo se marca como tal.
- Movimiento: uno solo. Al elegir una opción, las capas de su planta «se pegan» una tras otra. Va dentro de `prefers-reduced-motion: no-preference`.
- Accesibilidad: contraste AA, foco visible (`--foco`), objetivos de 44 px como mínimo y el resultado del filtro dicho en palabras (`aria-live`).
- Celular: el tallo baja por la izquierda, con medallones más chicos y el texto al lado.
