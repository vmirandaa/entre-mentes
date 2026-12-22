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

## Composición (revisada el 22-12-2026 tras una auditoría de originalidad, espacio y contenido)

El primer armado se leía como copia de las referencias y dejaba media pantalla vacía. Reglas desde entonces:

- **Cada sección tiene su propia composición;** ninguna repite la de la anterior ni la de una referencia. No se usan: fila de píldoras de pago, lista 01/02/03, acordeón con «+», fila de tarjetas de precio, etiquetas en píldora sobre los títulos.
- **Un dato, un lugar.** Valores y pago solo en `#precios`; dirección y horario completos solo en `#contacto`; «te ayudamos a elegir» solo en la última fila del equipo. El índice de la portada enlaza a esas secciones.
- **Color con significado, no por posición.** Un solo panel durazno (valores), un solo panel salvia (contacto) y petróleo solo en el pie. Los puntos `--adultos` y `--ninos` marcan el público en el selector, el equipo y las preguntas.
- **Todo el ancho.** A 1920 px cada sección ocupa de lado a lado con columnas; los párrafos limitan su propia línea.
- **Cursiva Alegreya** solo en: el titular, los verbos de los pasos, las preguntas y «un mensaje» del cierre.

## Secciones

1. **Portada (`.portada`):** titular a la izquierda con el aviso de crisis (línea con filete coral), selector a la derecha (`.selector`, dos filas `.opcion` que filtran el equipo) y abajo un índice de tres datos (`.sumario`).
2. **Equipo (`#equipo`):** riel con título, filtros (`.filtro`) y estado; al lado, directorio en filas (`.persona`) sin tarjetas ni retratos, y una fila fija `.persona-ayuda`.
3. **Valores (`#precios`):** panel durazno con tarifa de línea de puntos (`.tarifa`) y «Cómo se paga» (`.pago`).
4. **Cómo empezar (`#empezar`):** línea de tiempo de tres pasos (`.pasos`) sobre arena, con el verbo en cursiva verde.
5. **Preguntas (`#preguntas`):** abiertas, en dos grupos según para quién es la hora (`.preguntas-grupo`), separadas por un hilo.
6. **Contacto (`#contacto`):** panel salvia con el llamado y una ficha de cuatro datos en cruz (`.canales`).
7. **Pie:** marca a un lado y enlaces al otro, sobre petróleo.

## Piezas comunes

- **Barra (`.barra`):** flotante, en píldora, queda pegada arriba al bajar. Bajo 64rem deja solo la marca y «Pedir hora».
- **Marca (`.marca`):** dos círculos que se encuentran y «entre *mentes*». Provisional hasta tener el logo del centro.
- **Panel (`.panel`):** bloque grande redondeado (`--radio`) con color propio.
- **Botones:** píldora. Uno principal por pantalla; el resto de contorno.

## Reglas que se mantienen

- Contraste AA y controles de al menos 44 px.
- Movimiento solo si la persona no pidió reducirlo.
- Datos inventados envueltos en `class="dato-ejemplo"`.
