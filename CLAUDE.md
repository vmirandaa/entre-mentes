# CLAUDE.md

ENTRE MENTES: sitio de un centro de salud mental con varios psicólogos (adultos, niños y adolescentes, parejas y familias; presencial y online). Todo el texto visible, los comentarios y la documentación van en español. `PRODUCT.md` tiene la verdad del producto, `design.md` el sistema de diseño (leerlo antes de tocar estilos) y `PENDIENTES.md` lo que falta confirmar o hacer.

## Etapas

1. **Ahora: página informativa estática.** Sin servidor ni base de datos: HTML + SCSS compilado + un script pequeño. El contacto es por WhatsApp (enlaces `wa.me` con mensaje listo).
2. **Después: agenda de citas.** Horas libres del equipo, reserva, pago, confirmaciones y panel del centro. Se planea aparte (ver `PENDIENTES.md`); probablemente con el mismo estilo de servidor Node de `../amiguito3d`.

## Comandos

- `npm run build:css` / `npm run watch:css`: compila `scss/main.scss` → `css/main.css`. `css/main.css` es generado: nunca se edita a mano, pero se guarda en git para publicar sin compilar.
- Ver el sitio: `python -m http.server 4180 --bind 127.0.0.1` en esta carpeta y abrir http://127.0.0.1:4180. Con doble clic el filtro de la enredadera no corre en el navegador integrado.

## Publicación

- Repo: https://github.com/vmirandaa/entre-mentes (público). GitHub Pages publica la rama `main` tal cual, sin compilar: https://vmirandaa.github.io/entre-mentes/
- Para publicar un cambio: `npm run build:css`, commit (incluido `css/main.css`) y `git push`. Pages tarda cerca de un minuto.
- El sitio vive bajo `/entre-mentes/`: las rutas de archivos deben ser relativas (`css/main.css`), nunca con `/` inicial.

## Estructura

- `index.html` (portada) y `privacidad.html`. Los nombres en español son las URLs públicas. La barra (con su botón «Escríbenos») y el pie se repiten en ambas: si cambias uno, cambia el otro.
- `js/main.js`: script clásico (no módulo). Las opciones de la enredadera (hoy dos: «Para mí» y «Para mi hijo o hija»; «Para nosotros» está comentada en `index.html` hasta confirmar si atienden parejas y familias) filtran el equipo por `data-filtro` / `data-atiende`, dicen el resultado en palabras, cambian el mensaje del botón de WhatsApp y muestran cuántos profesionales atienden cada caso (`data-cuenta`). Sin JavaScript todo se ve igual y las opciones solo bajan al equipo. El mismo script dibuja la enredadera de la portada dentro de `svg.vid` (`dibujarVid`), a partir de la posición de las flores; sin JavaScript no hay enredadera.
- `scss/`: `_tokens.scss` (paleta y medidas: el único lugar con colores), `_fonts.scss`, `_base.scss`, `_components.scss` (barra, botones, opciones y enredadera de la portada, plantas, pie) y una parte por página en `scss/pages/`.
- Las plantas son SVG dentro del HTML, dibujadas en capas de color plano. Sus clases empiezan con `p-` y van sin ancestro en el selector, porque las flores se repiten con `<use>` y el selector no cruza al interior de cada copia.
- `assets/fonts/`: Alegreya (títulos) y Alegreya Sans (texto), guardadas en el proyecto.

## Datos por confirmar

- Todo lo envuelto en `<span class="dato-ejemplo">` es un dato inventado de ejemplo (dirección, precios, horario, contacto, registros, respuestas de preguntas, datos de privacidad) que el centro debe reemplazar; no tiene estilo propio, la clase sirve para encontrarlos. Los seis perfiles del equipo también son de ejemplo, y el pie lo avisa.
- El número de WhatsApp de prueba es `56900000000`: para cambiarlo, reemplázalo en todo `index.html`.
