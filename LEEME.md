# La Dolce Vita · Atitlán · Two Design

Esta carpeta está completa: invitación, admin y panel de los novios. No depende de ninguna otra.
Es el mismo motor que Jardín bordado (admin, panel, Firebase); solo cambia el diseño: `index.html`, `img/` y `modelo.js`.

Demo: Daniela & Alessandro · sábado 13 de noviembre de 2027 · Villa Limonaia, Santa Catarina Palopó (Lago de Atitlán).
Evento de la demo en Firebase: `danielayalessandro2027` (separado del de Jardín bordado).

## Lo propio de este diseño

- Apertura: persianas de madera con un azulejo de mayólica con las iniciales; al tocarlo se abren hacia la terraza frente al lago, entra la luz y caen pétalos de bugambilia.
- Ilustraciones en acuarela (generadas en Higgsfield): limones, azulejos, bugambilias, lago y volcanes.
- Íconos del itinerario: `iglesia`, `anillos`, `brindis`, `cena`, `marimba`, `lancha` (`img/icon-NOMBRE.webp`).
- Música: `cancion.mp3`, reproducida desde el archivo local de la invitación.
- Modo grabación para TikTok: `?video=1` abre solo y baja despacio por la invitación.

Se publica tal cual (Cloudflare Pages, Netlify u otro hosting de archivos).

## Qué hay aquí

| Archivo | Para qué es |
| --- | --- |
| `index.html` + `img/` | La invitación (el diseño de este modelo) |
| `modelo.js` | Lo propio de este diseño: secciones, datos de ejemplo, íconos del itinerario |
| `campos.js` | Lista de textos y enlaces editables (respaldo para el admin) |
| `admin.html` | Admin de Two Design: invitados, textos, enlaces, funciones del panel, mensajes |
| `panel.html` | Panel de los novios: confirmaciones, mensajes, mesas en 3D, banquete, llegadas |
| `contenido.js`, `mensajes.js`, `firebase-db.js` | Motor (no hace falta tocarlos) |
| `firebase-config.js` | Conexión a Firebase y datos del evento |
| `panel.webmanifest` | Para instalar el panel en el celular |

## Para cada boda nueva

1. Copia esta carpeta completa y ponle el nombre de la boda.
2. En `firebase-config.js` cambia:
   - `defaultEventId`: un nombre único, sin espacios ni acentos (ej. `mariaypedro2027`).
   - `pareja`: nombres y fecha.
3. Publica la carpeta.
4. Entra al admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
   - **Invitación → Enlace de la invitación:** pega la dirección del sitio.
   - **Invitación:** cambia nombres, fecha, fecha límite, lugar, álbum, banco, itinerario y textos.
   - **Invitados:** agrégalos uno por uno o con **Subir lista** (Excel, Word, PDF, texto).
   - **Panel de novios → Clave de los novios:** crea su clave y copia el link para enviárselo.
5. Cambia en `index.html` la línea `og:image` por la dirección completa de `img/og.jpg`
   (es la foto que se ve al compartir el link por WhatsApp).

Todo lo del admin se guarda solo (arriba a la derecha dice "Guardando…" y luego "Todo guardado").

## Direcciones

- Invitación de un invitado: `https://TU-SITIO/?id=1`
- Panel de los novios: `https://TU-SITIO/panel?k=CLAVE-DE-LOS-NOVIOS`
- Admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`

## Firebase

Cada evento vive en `eventos/{defaultEventId}` con estas secciones, que se crean solas:
`invitados`, `rsvp`, `deseos`, `contenido` (lo editado en el admin) y `panel` (grupos, mesas, plano, envíos, llegadas, ajustes).
Las reglas deben permitir leer y escribir en `contenido` y `panel` además de las de siempre.

## Si cambias el diseño de este modelo

Puedes cambiar estilos y textos libremente. Si cambias la estructura de `index.html`, conserva estas piezas que usan el admin y el panel:
`#gateName`, `#gName`, `#gPass`, `#gWord`, los botones `.yn` (Sí / No), `#stTxt`, `#wall`, `#dots`, `#openWish`,
`#tl` (itinerario), `#qrLink`, `#albumBtn`, `#qr`, `#openBank`, `a.cal`, `#monoT` y las secciones listadas en `modelo.js`.
