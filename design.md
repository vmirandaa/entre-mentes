# Diseño: ENTRE MENTES

Dirección «Láminas de flora nativa» (17-12-2026), con la portada convertida en enredadera el mismo día y la paleta de la marca del centro desde el 18-12-2026. Todo cambio de diseño parte de aquí; se cambia a propósito.

## Idea

El centro como flora nativa chilena dibujada al estilo de las láminas coloreadas a mano del Atlas de Claudio Gay. En la portada, un tallo de enredadera serpentea y en cada curva florece un medallón circular, uno por tipo de atención; la persona toca el suyo para encontrar a quien la puede atender. La enredadera pasa por detrás del botón de WhatsApp y termina ahí; en las demás secciones sigue el follaje de los costados. Se evita lo típico del rubro (foto de banco de alguien sonriendo, tarjetas redondeadas) y todo lo cursi o new age.

## Sistema

- **Paleta de la marca**, sacada de las imágenes de su Instagram (@entrementesrancagua): crema `--crema` (fondo), petróleo `--petroleo` (títulos, texto y secciones oscuras; la barra y el pie en `--petroleo-hondo`), verde azulado `--verde-azulado` (botones, en forma de píldora con `--radio-pildora`, como en el Instagram), menta `--menta` (portada y «Cómo empezar»; los medallones de la portada van en crema para destacar sobre ella), verdes salvia en hojas y tallos, y coral `--coral` como acento escaso (borde del aviso de crisis).
- **Regiones:** la página es crema; `.menta` y `.oscuro` cambian el fondo de una sección entera. Los componentes usan solo `--fondo`, `--texto`, `--texto-suave`, `--hilo`, `--foco` y `--accion`, que cada región redefine: así un mismo componente sirve en crema y en petróleo.
- **Una planta y un pigmento por tipo de atención**, con el mismo significado en toda la página:
  - Adultos: amancay (*Alstroemeria aurea*), amarillo `--amancay`.
  - Niños y adolescentes: azulillo (*Pasithea caerulea*), azul `--azulillo`.
  - Parejas y familias: chilco (*Fuchsia magellanica*), magenta `--chilco`. Su opción está sacada de la portada por ahora (comentada en `index.html`) hasta confirmar si el centro las atiende; el pigmento sigue en los perfiles de ejemplo.
- **Acción principal** (escribir por WhatsApp): botón verde azulado con texto menta sobre fondos claros, y crema con texto petróleo sobre petróleo. Un botón principal por pantalla; el resto es de contorno.
- **Enredadera (`.vid`, rehecha el 18-12-2026):** un solo SVG que cubre la portada y que `js/main.js` (`dibujarVid`) traza según dónde quedaron las flores: nace en un rulo, pasa por detrás de cada medallón y del botón de WhatsApp y termina en una hoja. Lleva una hebra fina enroscada (`.vid-hebra`), hojas con nervio, ramitas de cuatro hojas y zarcillos; ninguno cae sobre un texto. Se redibuja al cambiar el tamaño. Sin JavaScript la portada queda sin enredadera. Cada opción (`.rama`) es un medallón crema con filete interior y el texto al lado.
- **Plantas:** dibujadas en capas de color plano (sin sombras ni degradados). Sin su nombre escrito: no aporta a quien busca ayuda.
- **Tipos:** Alegreya para títulos (serif de trazo caligráfico, orgánica); Alegreya Sans para el texto, a 18 px porque sus letras son chicas para su tamaño.
- **Hilos de 1 px** separan filas y bloques en vez de tarjetas con relleno.
- **Escena:** alguien en el celular, a menudo con algo de inquietud. Por eso los colores son cálidos y calmos, hay poco movimiento y los textos son cortos y directos.

## Reglas

- Ningún color escrito a mano fuera de `scss/_tokens.scss`.
- No usar etiquetas pequeñas encima de los títulos, ni números de sección (salvo los pasos de «Cómo empezar», donde el orden importa).
- Nada inventado: sin testimonios, cifras, títulos ni fotos de personas que no existan. Lo de ejemplo se marca como tal.
- Movimiento: uno solo. Al elegir una opción, las capas de su planta «se pegan» una tras otra. Va dentro de `prefers-reduced-motion: no-preference`.
- Accesibilidad: contraste AA, foco visible (`--foco`), objetivos de 44 px como mínimo y el resultado del filtro dicho en palabras (`aria-live`).
- Celular: la enredadera baja por la izquierda, por el eje de los medallones (más chicos), con el texto al lado.

## Follaje de los costados

- Siete ramas distintas, ninguna repetida (`assets/follaje-a…g.svg`, generadas con `python tools/follaje.py`): arco largo (a), corta de hojas grandes (b), colgante fina tipo sauce (c), abierta con dos ramitas (d), tallo en S de hojas redondas en pares, tipo eucalipto (e), fronda de hojas en pares tipo helecho (f) y rama con racimos de bayas (g). Se usan como máscara pintada con `--follaje` (salvia al 20 % sobre claro, 16 % sobre petróleo).
- **Una por sección, alternando de lado; la portada es la única con dos** (a a la derecha arriba y g a la izquierda abajo, fija en `.atlas::after`): portada a (derecha), equipo d (izquierda), cómo atendemos c (derecha), cómo empezar b (izquierda), preguntas e (derecha), contacto f (izquierda). Se eligen con las clases `follaje-b…f` (sin clase es la a) y `follaje-izq` en la sección. Una sección nueva lleva una rama nueva, no una repetida.
- Van detrás del contenido (`z-index: -1`) y no reciben clics. A la derecha cuelgan desde arriba; con `follaje-izq` suben desde la esquina de abajo.
- En celular quedan solo las de la derecha. Si molesta la lectura, se baja la opacidad en `--follaje`, no se quita el contraste al texto.
