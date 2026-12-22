# Sistema de diseño · Entre Mentes

Rediseño del 22-12-2026 (rama `rediseno`), a partir de tres referencias que envió el centro. Reemplaza la dirección botánica anterior (flores, enredadera y follaje), que quedó en `main`. Todo cambio de diseño parte de aquí; se cambia a propósito.

## Referencias y qué se tomó de cada una

- **Estructura — saludamente.cl:** barra con botón, titular grande, aviso de crisis, tarjetas «¿para quién buscas ayuda?», formas de pago, ventajas, equipo, preguntas, precios, cierre con canales y pie en columnas.
- **Paleta — Mooring (plantilla de Framer):** los colores de la marca en tonos arena, más cálidos y menos saturados.
- **Lo visual — The Practice (plantilla de Framer):** barra flotante en píldora, paneles grandes de esquinas redondeadas, títulos que mezclan sans con palabras en serif cursiva, etiquetas en píldora y listas numeradas.

Nada floral: sin plantas, hojas ni enredadera.

## Color (todo en `scss/_tokens.scss`)

- Fondo arena `--arena`; tarjetas `--papel`; paneles `--durazno`, `--salvia` (verde gris tenue) y `--petroleo` (clase `.oscuro`).
- Texto `--tinta` y `--tinta-suave`. Acción principal en `--petroleo` sobre claro y en arena sobre petróleo.
- `--coral` solo en el aviso de crisis.
- Un color por tipo de atención (`--adultos`, `--ninos`, `--parejas`) para los puntos de las etiquetas del equipo y la marca.
- Cada panel cambia las variables de región (`--fondo`, `--texto`, `--texto-suave`, `--hilo`, `--tarjeta`, `--accion`): los componentes no escriben colores.

## Tipografía

- Alegreya Sans para todo, títulos incluidos (peso 500, interletra apretada).
- Dentro de un título, las palabras destacadas van en `<em>`: Alegreya cursiva. Una o dos palabras por título, no más.
- Texto base de 18 px.

## Piezas

- **Barra (`.barra`):** flotante, en píldora, queda pegada arriba al bajar. Bajo 56rem deja solo la marca y «Pedir hora».
- **Marca (`.marca`):** dos círculos que se encuentran y «entre *mentes*». Provisional hasta tener el logo del centro.
- **Etiqueta (`.etiqueta`):** píldora chica con un punto, sobre cada sección y tarjeta.
- **Panel (`.panel`):** bloque grande redondeado (`--radio`) con color propio: `.salvia`, `.durazno` u `.oscuro`.
- **Lista numerada (`.lista-numerada`):** 01, 02, 03 en serif cursiva, con línea entre puntos.
- **Opciones de la portada (`.opcion`):** dos tarjetas grandes que filtran el equipo; la elegida queda con borde.
- **Equipo (`.persona`):** tarjeta con retrato de iniciales (`.retrato`) hasta tener fotos.
- **Botones:** píldora. Uno principal por pantalla; el resto de contorno.

## Reglas que se mantienen

- Contraste AA y controles de al menos 44 px.
- Movimiento solo si la persona no pidió reducirlo.
- Datos inventados envueltos en `class="dato-ejemplo"`.
