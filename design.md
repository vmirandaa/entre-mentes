# Sistema de diseño · Entre Mentes

Rediseño del 22-12-2026 (rama `rediseno`), a partir de tres referencias que envió el centro. Reemplaza la dirección botánica anterior (flores, enredadera y follaje), que quedó en el commit `e8c9384`. Todo cambio de diseño parte de aquí; se cambia a propósito.

## Referencias y qué se tomó de cada una

- **Estructura — saludamente.cl:** barra con botón, titular grande, aviso de crisis, tarjetas «¿para quién buscas ayuda?», formas de pago, ventajas, equipo, preguntas, precios, cierre con canales y pie en columnas.
- **Paleta — Mooring (plantilla de Framer):** los colores de la marca en tonos arena, más cálidos y menos saturados.
- **Lo visual — The Practice (plantilla de Framer):** barra flotante en píldora, paneles grandes de esquinas redondeadas, títulos que mezclan sans con palabras en serif cursiva, etiquetas en píldora y listas numeradas.

Nada floral: sin plantas, hojas ni enredadera.

## Color (todo en `scss/_tokens.scss`, salvo la copia del esqueleto en `index.html`)

- Fondo arena `--arena`; tarjetas `--papel`; paneles `--durazno`, `--salvia` (verde gris tenue) y `--petroleo` (clase `.oscuro`).
- Texto `--tinta` y `--tinta-suave`. Acción principal en `--petroleo` sobre claro y en arena sobre petróleo.
- `--coral` solo en el aviso de crisis.
- Un color por tipo de atención (`--adultos`, `--ninos`) para los puntos de las etiquetas.
- Cada panel cambia las variables de región (`--fondo`, `--texto`, `--texto-suave`, `--hilo`, `--tarjeta`, `--accion`): los componentes no escriben colores.

## Tipografía

- Alegreya Sans para todo, títulos incluidos (peso 500, interletra apretada).
- Dentro de un título, las palabras destacadas van en `<em>`: Alegreya cursiva. Una o dos palabras por título, no más.
- Texto base de 18 px.

## Composición: estructura intermedia (22-12-2026)

Hubo dos intentos antes. El primero era aireado pero se leía como copia de las referencias y dejaba media pantalla vacía. El segundo era propio y usaba todo el ancho, pero saturaba: las mismas palabras en un 31 % menos de alto y sin nada plegado. Esta es la versión intermedia que aprobó el usuario. Reglas:

- **Una pregunta por sección** (¿para quién?, ¿quién atiende?, ¿cuánto cuesta?, ¿y si tengo dudas?, ¿cómo empiezo?) y no más de dos temas a la vista en una pantalla.
- **Pocos bloques grandes, no muchas columnas chicas:** máximo dos columnas de lectura por sección (tres solo en los pasos, que son frases cortas).
- **Tres niveles:** a la vista lo necesario para decidir; plegado con `<details>` lo que se consulta (respuestas, condiciones de pago, registros); fuera lo que repite.
- **Un dato, un lugar.** Valores solo en `#precios`; dirección y horario solo en el cierre. La única repetición es el `*4141` (portada, su copia en el esqueleto y pie).
- **Letra mínima de 16 px:** texto de lectura a 18 px; datos secundarios, notas y pie a 16 px.
- **Color con significado:** durazno = adultos, salvia = niños y adolescentes (tarjetas de la portada y puntos). Solo dos paneles de color (valores durazno, cierre salvia) y petróleo solo en el pie.
- **No vuelven:** fila de píldoras de pago, lista 01/02/03, tres tarjetas de precio, etiquetas en píldora sobre los títulos, retratos de iniciales, índice de datos en la portada, tabla del equipo en cuatro columnas.
- **Cursiva Alegreya** solo en: la marca, la pregunta del titular, las preguntas frecuentes, los verbos de los pasos y «un mensaje» del cierre.

## Secciones

1. **Portada (`.portada`):** línea de lugar, titular centrado («Estamos para acompañarte. *¿Por dónde empezamos?*») y dos tarjetas grandes de color (`.opcion`) que filtran el equipo. El aviso de crisis (`.urgencia`) va en el HTML antes de las tarjetas y desde 40rem se muestra debajo de ellas. De fondo va la foto de la casa del centro (`assets/casa.webp`, en `.portada::before`) con un velo arena: casi tapada tras el titular y más visible desde las tarjetas. Se desvanece hacia «El equipo», pero recién bajo el letrero, para no aclararlo. Todo texto sobre la foto que no esté tras el velo fuerte lleva fondo papel.
2. **Equipo (`#equipo`):** título y filtros (`.filtro`) en una fila; cuatro tarjetas `.persona` en 2 × 2 con nombre, público, temas, modalidad y botón; fila `.persona-ayuda`; y los registros en un desplegable común (`.plegado.registros`).
3. **Valores (`#precios`):** panel durazno con dos cifras grandes unidas por línea de puntos (`.tarifa`) y las condiciones de pago plegadas.
4. **Preguntas (`#preguntas`):** dos grupos lado a lado; cada pregunta es un `<details>` en fila con hilo, sin caja, y solo la primera de cada grupo viene abierta.
5. **Cierre (`#contacto`):** panel salvia con el llamado y el botón de WhatsApp, los tres pasos en una frase cada uno (`.pasos`) y dirección y horario (`.lugar`).
6. **Pie:** marca a un lado y enlaces al otro, sobre petróleo.

## Piezas comunes

- **Barra (`.barra`):** flotante, en píldora, queda pegada arriba al bajar. Bajo 64rem deja solo la marca y «Pedir hora».
- **Marca (`.marca`):** el logo del centro (cabeza de perfil con un árbol) sin su texto, junto a «entre *mentes*». `assets/logo.svg` se vectorizó desde una lámina de su Instagram; `.marca-logo` lo usa como máscara y toma el color del texto de cada región.
- **Panel (`.panel`):** bloque grande redondeado (`--radio`) con color propio.
- **Desplegable (`.plegado`):** una línea subrayada con flecha, sin caja.
- **Botones:** píldora. Uno principal por pantalla; el resto de contorno.

## Carga (24-12-2026)

Un esqueleto va solo donde de verdad se espera, y nunca tapa algo que ya llegó: ni el texto ni, sobre todo, el aviso de crisis.

- **Esqueleto de la portada:** mientras llega `css/main.css` no hay nada que mostrar, así que `index.html` dibuja la silueta de la portada: barra, titular y las dos tarjetas en su color. **El aviso de crisis va con su texto y sus enlaces de verdad**, para que se lea y se pueda llamar aunque la carga se corte. Aparece solo si la espera pasa de 0,2 s; con una conexión normal no se ve. Late despacio tres veces y se queda quieto. Lo saca un script de una línea apenas llega la hoja de estilos, o falla. Sus colores, sus medidas y el texto del aviso copian los de la portada: si cambian allá, cambiarlos también en el esqueleto.
- **Foto:** debajo va la misma foto en 48 × 24 px, escrita dentro del CSS. Se ve borrosa al instante y la de verdad la tapa al llegar. En celular se baja solo la franja que cabe (`casa-celular.webp`).
- **Letras:** mientras llegan se ve una letra del sistema ajustada al ancho de Alegreya (`Respaldo …` en `scss/_fonts.scss`), para que el texto no salte y el enlace *4141 no se mueva bajo el dedo.
- **Después (agenda):** las horas libres vendrán de un servidor, y ahí sí corresponde un esqueleto en la lista de horas.

## Reglas que se mantienen

- Contraste AA y controles de al menos 44 px.
- Movimiento solo si la persona no pidió reducirlo.
- Datos inventados envueltos en `class="dato-ejemplo"`.
