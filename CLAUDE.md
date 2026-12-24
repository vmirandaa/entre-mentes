# CLAUDE.md

ENTRE MENTES: sitio de un centro de salud mental con varios psicólogos (adultos, niños y adolescentes; parejas y familias por confirmar; en la consulta y online). Todo el texto visible, los comentarios y la documentación van en español (salvo `PRODUCT.md`, en inglés porque lo lee la herramienta de diseño). `PRODUCT.md` tiene la verdad del producto, `design.md` el sistema de diseño (leerlo antes de tocar estilos) y `PENDIENTES.md` lo que falta confirmar o hacer.

## Etapas

1. **Ahora: página informativa estática.** Sin servidor ni base de datos: HTML + SCSS compilado + un script pequeño. El contacto será por WhatsApp; mientras no haya número real, los botones de contacto no llevan a ninguna parte.
2. **Después: agenda de citas.** Horas libres del equipo, reserva, pago, confirmaciones y panel del centro. Se planea aparte (ver `PENDIENTES.md`).

## Comandos

- `npm run build:css` / `npm run watch:css`: compila `scss/main.scss` → `css/main.css`. `css/main.css` es generado: nunca se edita a mano, pero se guarda en git para publicar sin compilar.
- Ver el sitio: `python -m http.server 4180 --bind 127.0.0.1` en esta carpeta y abrir http://127.0.0.1:4180. Con doble clic el filtro del equipo no corre en el navegador integrado.

## Publicación

- Repo: https://github.com/vmirandaa/entre-mentes (público). GitHub Pages publica la rama `main` sin compilar el SCSS: https://vmirandaa.github.io/entre-mentes/. Pages pasa por Jekyll, que convierte cada `.md` en una página: `_config.yml` deja fuera las notas de trabajo.
- El rediseño (rama `rediseno`) se unió a `main` y se publicó el 23-12-2026; la versión floral anterior quedó en el commit `e8c9384`. No se hace push sin que el usuario lo pida.
- Para publicar un cambio: `npm run build:css`, commit (incluido `css/main.css`) y `git push`. Pages tarda cerca de un minuto. Quien entró en los últimos 10 minutos puede ver el HTML nuevo con el CSS y el script anteriores: para revisar, recargar con Ctrl+F5.
- El sitio vive bajo `/entre-mentes/`: las rutas de archivos deben ser relativas (`css/main.css`), nunca con `/` inicial.

## Estructura

- `index.html` (portada) y `privacidad.html`. Los nombres en español son las URLs públicas. La barra (con su botón «Pedir hora») y el pie se repiten en ambas: si cambias uno, cambia el otro.
- `js/main.js`: script clásico (no módulo). Las dos tarjetas de la portada («Para mí» y «Para mi hijo o hija») y los dos filtros junto al título del equipo («Adultos» y «Niños y adolescentes») filtran el equipo por `data-filtro` / `data-atiende`, y el resultado se dice en palabras. Para sumar un grupo (falta confirmar si atienden parejas y familias) hay que agregar también su nombre en `GRUPOS`. Al cargar, el script corrige los números (`data-cuenta` y la frase del equipo) según las personas que hay en la página. Sin JavaScript todo se ve igual y las opciones solo bajan al equipo.
- Esqueleto de carga: `index.html` lleva escritos sus estilos y su dibujo, y por eso la hoja `css/main.css` va en el `<body>`, justo después; no moverla al `<head>`. Ver «Carga» en `design.md`.
- `scss/`: `_tokens.scss` (paleta y medidas: el único lugar con colores, salvo el esqueleto), `_fonts.scss`, `_base.scss`, `_components.scss` (barra, marca, botones, panel, pie) y una parte por página en `scss/pages/`.
- `assets/fonts/`: Alegreya Sans (títulos y texto) y Alegreya cursiva (palabras destacadas), guardadas en el proyecto. `assets/casa.webp` es la foto de la portada y `casa-celular.webp`, su franja derecha para celular.

## Datos por confirmar

- Todo lo envuelto en `<span class="dato-ejemplo">` es un dato inventado de ejemplo (dirección, precios, horario, contacto, registros, respuestas de preguntas, datos de privacidad) que el centro debe reemplazar; no tiene estilo propio, la clase sirve para encontrarlos. Los cuatro perfiles del equipo también son de ejemplo, y el pie lo avisa.
- Los botones de contacto («Pedir hora…», «Pedir orientación», «Escríbenos por WhatsApp») son `<button type="button">` sin acción a propósito, y el número `+56 9 0000 0000` es ficticio. Con el número real pasan a `<a href="https://wa.me/…?text=…">` en `index.html` y `privacidad.html`.
