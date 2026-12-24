# Pendientes

Ideas y pedidos para retomar más adelante. No están hechos.

## Dónde quedamos (22-12-2026)

La página informativa (Etapa 1) está armada con datos de ejemplo: portada con dos tarjetas que filtran el equipo, equipo, valores, preguntas frecuentes, cierre con los pasos para empezar y el contacto, aviso de crisis y privacidad. Es el rediseño, publicado el 23-12-2026 como muestra para el cliente, con datos de ejemplo y botones de contacto sin acción. Falta todo lo que debe dar el centro.

## Visto en el Instagram del centro (18-12-2026), por confirmar antes de pasarlo al sitio

Publicación https://www.instagram.com/p/DhGQaAjGvG0 de @entrementesrancagua. De ahí salió la paleta (ya aplicada). Datos que aparecen:

- Están en el centro de Rancagua (ya puesto en la portada).
- Precio diferencial para pacientes FONASA.
- Atienden a niños, adolescentes y adultos. **No mencionan parejas ni familias**: la portada no tiene opción «Para nosotros». Si las atienden, se agrega una tercera tarjeta.
- Áreas: ansiedad y estrés; duelo y adaptación a los cambios; regulación emocional y autoestima; trastornos de la personalidad; consumo problemático y adicciones. Acompañan a personas neurodivergentes.
- Infantil: miedos y ansiedad de separación, manejo de emociones y frustración, cambios de ánimo y conducta, adaptación escolar y vínculos con pares, autoestima y autonomía; apoyo a niños y niñas neurodivergentes.
- Ya tienen logo (una cabeza de perfil con un árbol por dentro) y un letrero «Entre Mentes · Salud y Bienestar». Ya está en el sitio sin su texto, vectorizado desde una lámina de Instagram; pedir el archivo original (SVG o PNG grande) para reemplazarlo.
- El centro pide escribir por mensaje directo de Instagram; el sitio dirá WhatsApp (decidido el 23-12-2026) y enlaza a su Instagram en el cierre.

## Del centro, para publicar

- Dirección de la consulta y horario de atención.
- **Número de WhatsApp real** y correo (hoy `+56 9 0000 0000` y `hola@ejemplo.cl`, ficticios). Hasta tenerlo, los botones de contacto no hacen nada: **activarlos antes de la versión definitiva**. Todos los datos de ejemplo están marcados con `class="dato-ejemplo"` en el HTML.
- Equipo real: nombre, título, enfoque, a quién atiende, temas, modalidad y número de registro en la Superintendencia de Salud. ¿Con o sin foto?
- Duración y valor de la sesión, boleta y reembolso (Isapre, Fonasa, seguros), política de cancelación, edad mínima de los niños.
- Archivo original del logo (hoy `assets/logo.svg` y `favicon.svg` vienen de una lámina de Instagram).
- Razón social, RUT y dirección para `privacidad.html`; que un abogado revise ese texto.
- Línea `*4141`: verificada el 24-12-2026 en las páginas del MINSAL, DIPRECE y ChileAtiende (nombre, gratuita y a toda hora). El MINSAL pide llamar **desde un celular**; sobre teléfonos fijos las fuentes oficiales no coinciden. El aviso suma el **SAMU 131** porque el MINSAL indica ese número o la urgencia más cercana si hay peligro, y porque reconoce que el `*4141` a veces no alcanza a contestar. Volver a comprobar los dos números antes de la versión definitiva.

## Antes de la versión definitiva

- Dominio y hosting (sirve uno estático: GitHub Pages, Netlify o Cloudflare Pages).
- **Quitar el `noindex`** de `index.html` y `privacidad.html` cuando estén los datos reales. Está para que Google no muestre a los cuatro psicólogos inventados, con su registro inventado, como si existieran.
- Textos propuestos el 24-12-2026 y no aplicados, para decidir: en el pie, avisar que el horario y varias respuestas también son de ejemplo; en privacidad, decir que GitHub guarda la dirección IP de cada visita (el título dice «no guarda tus datos») y cambiar el RUT de ejemplo, que es un número válido; en la respuesta a los padres, aclarar de quién es «su seguridad».
- Imagen para compartir (Open Graph), `robots.txt` y `sitemap.xml` (los dos últimos solo sirven con dominio propio).
- Revisar en un iPhone y en un Android reales. Lo primero: **tocar el `*4141`** en el aviso de crisis y en el pie, desde Safari, desde Chrome y desde el navegador que abre Instagram. Apple advierte que el teléfono puede no marcar enlaces con asterisco y Firefox para Android los bloquea. Si al tocarlo no pregunta si quieres llamar, cambiar el texto a «Marca *4141 desde un celular» (cancelar antes de que llame, para no ocupar la línea).

## Etapa 2: agenda de citas (por planear)

- Paso intermedio posible sin programar: el botón «Agendar» lleva a Cal.com o a la agenda de citas de Google Calendar.
- Sistema propio: horas libres por profesional, reserva, pago (por ejemplo, Flow), confirmación y recordatorios por correo, cancelar o cambiar hora, panel del centro para la disponibilidad.
- Datos de salud = datos sensibles (Ley 21.719): guardar lo mínimo (nombre, contacto, hora), sin notas clínicas.

## Rediseño del 22-12-2026 (rama `rediseno`)

- **Fotos:** las referencias del centro se apoyan en fotografías. Faltan fotos del equipo (hoy las tarjetas van sin foto) y del interior; de la fachada hay una (ver más abajo).
- **Precios, formas de pago y los tres pasos para empezar** son de ejemplo: confirmar con el centro.
- **Tercera tarjeta «Para nosotros»** (parejas y familias): no está; agregarla si el centro confirma que atiende esos casos.
- **Botón «Pedir hora»:** no hace nada por ahora; llevará a WhatsApp hasta que exista la agenda.

## Preguntas para el centro (salieron de la revisión de contenido del 22-12-2026)

Hoy la página responde estas cosas con datos de ejemplo; hay que confirmarlas o borrar el texto.

1. ¿El valor FONASA es una rebaja propia o se paga con bono?
2. ¿Online y presencial valen lo mismo?
3. ¿Hay medios de pago además de transferencia?
4. ¿La primera sesión infantil es con los adultos a cargo? ¿Desde qué edad atienden?
5. ¿Qué les dicen a los padres de un adolescente que no quiere ir?
6. ¿Qué se comparte con los padres de lo que conversa su hijo o hija?
7. Confirmar los tres pasos de «Cómo empezar», en especial que el valor se confirma antes de reservar.
8. Política de cambios de hora (hoy: sin costo con 24 horas de aviso).
9. Una línea «cómo trabajo» en palabras simples por profesional.

## Pasado desde Instagram al sitio (23-12-2026)

Datos publicados por el propio centro, ya sin marca de ejemplo: centro de Rancagua, presencial y online, áreas de adultos y de niños, atención a personas neurodivergentes, precio diferencial FONASA (el monto sigue siendo de ejemplo), que cuentan horarios y valor antes de agendar, su frase «Un espacio para sentir, comprender y crecer» y el enlace a su Instagram.

Falta, porque no está publicado: dirección exacta, horario, teléfono o WhatsApp, correo, montos y equipo. En las publicaciones aparece etiquetada una psicóloga; preguntar nombres, títulos y permiso antes de ponerlos en la página.

## Foto de fondo de la portada (23-12-2026)

`assets/casa.webp` sale de una publicación del Instagram del centro (https://www.instagram.com/p/DhEeAr-IzcP/, cuarta imagen). Está recortada para dejar fuera un auto y retocada: sin los dos tubos del techo ni los cables sobre el cielo y los árboles. Al cambiarla hay que rehacer también `casa-celular.webp` (sus 480 px de la derecha, WebP calidad 75) y la miniatura borrosa de 48 × 24 px escrita en `scss/pages/_inicio.scss`. **Antes de la versión definitiva:**

- Pedir permiso al centro, contarles del retoque y pedir la foto original en mejor calidad.
- Instagram marca esa publicación como «Contenido de IA»: preguntar si la casa se ve así de verdad.
- Muestra la fachada: confirmar que no les incomoda, ya que la dirección exacta no está publicada.
