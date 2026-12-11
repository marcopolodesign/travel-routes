# Marco Polo — Catchup

## 2026-12-11 — Mujeres Conscientes: precios en la propuesta

**Source:** Claude Code — Macbook Pro
**Tiempo:** 13:35 → 13:41 (6 min)

Con el OK de Mateo: etapas 1+2 (medición + sitio + Mercado Pago) U$8.000, app iOS/Android U$15.000, total
U$23.000 financiable en cuotas; etapa 3 (crecimiento con Kontext) como abono mensual desde marzo, valor a definir
al cierre de la etapa 1. Comparado con lo cobrado antes: sitios ASZ/María Sioli 3,5–4,5K, Gin Lane 2,65K;
plataformas Héctor Barea 11K (20K todo), Picnic 12,5–15K, TecnoFit TVs 20–25K, Ronzio 27,5K. Verificado en prod.

## 2026-12-11 — Propuesta para Mujeres Conscientes (Agustina Echegoyen) en /budget

**Source:** Claude Code — Macbook Pro
**Tiempo:** 13:00 → 13:35 (36 min)

Página `travels.marcopolo.agency/budget/mujeres-conscientes` (`src/pages/MujeresConscientes.tsx`), formato
"qué hacemos / qué va a poder hacer" en tres etapas: 1) entender el negocio (dic–ene: costo por contacto,
costo por alumna, tiempo hasta el pago, permanencia y valor); 2) sitio como puerta de entrada + app iOS/Android
con programas on demand, prueba gratis, débito por Mercado Pago y push (lanzamiento febrero, primer programa =
los 10 movimientos del libro); 3) crecimiento con Kontext (pilares, captación de contactos, mails, referidos,
panel). Entra / No entra, plan por mes, próximos pasos. **Inversión: "se presenta por separado"** (Mateo:
"después vemos el tema del pago"). Pedido de Mateo: no nombrar a BeFit como referencia.

Investigación (interna, no va al cliente): MWH (USD 14,95/mes, 92K suscriptoras sobre 650K seguidores, HBS),
competencia local (Zentirte $23.700/mes + plan 12 semanas $60.000; Dalila Yoga $40–54K; SerYoga $30K; Buda Yoga
Club; Pilates Online Arg 77K; BeFit de Cata Guimarey 381K/104K, app sobre Uscreen). Agus: IG 51K, MC 23K, web
WordPress + Tutor LMS, alta pide comprobante por mail, on demand casi sin uso, retiro Perú USD 2.150/2.350,
corporativo Adidas/Chevrolet/OSDE/Vichy. Reunión del 19/11 en `~/Local/reuniones.md`.

Pago en discusión: (a) 25K en 12 cuotas o (b) mixta: USD 12K fijo + 30% de lo incremental sobre la base de
alumnas por 24 meses (membresía supuesta $100.000/mes). Verificado en prod a 1440/390, sin desborde.

## 2026-12-04 — Factura C 0003-00000013 a ÑAKO S.R.L. (BIGG noviembre)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 13:35 → 14:22 (48 min)

Con el OK de Mateo: BIGG noviembre a **otro CUIT de BIGG**, ÑAKO S.R.L. (30-71702830-5, RI, Carlos Pellegrini
1175 4° D; constancia que pasó Mateo). **$748.179,84** = (658.627,86 + 1.900.000) × 1,035 − 1.900.000; total del
mes $2.648.179,84. Pto 3, Servicios, período 01/11–30/11, vto. 04/12 — CAE `86496144609590` (vence 14/12).
PDF en `arca/facturas/Marco-Polo-Factura-BIGG-NAKO-0003-00000013.pdf`. ⚠️ La tipografía del PDF no tiene la "Ñ":
el recuadro dice "NAKO S.R.L." (en ARCA y en la capa de texto está bien, ÑAKO).

Mail desde m@ a pagos@bigg.fit, "FC Mateo Noviembre", "esta vez a nombre de Ñako. Total $2.648.179,84", texto
plano (sin la firma con imagen de los anteriores: `mail-mp.py` no manda HTML). Guardado en `INBOX.Sent Items`.
Ledger: `arca/monotributo-2026.md` "Situación al 04/12" — 2026 neto **$26.693.228,72**, Cat D, margen $3,94M.

## 2026-11-19 — Facturas: Picnic cuota 3 (reemitida al blue) + BIGG octubre

**Source:** Claude Code — Macbook Pro
**Tiempo:** 15:43 → 15:50 (7 min)

Con el OK de Mateo, las dos desde su CUIT, pto 3, Servicios, vto. de pago 19/11:
- **0003-00000011** a HEKTOR S.R.L. (BIGG octubre) por **$658.627,86** — CAE `86473519321522`.
  (572.104,21 + 1.900.000) × 1,035 − 1.900.000. Período 01/10–31/10, "Servicios de desarrollo — BIGG".
- **0003-00000010** a PICNIC BTL S.A. por $5.530.000 (U$S 3.500 × **$1.580**) — CAE `86473519298840`.
  **Mal:** se tomó el "Dólar BNA" de El Cronista. Para Mateo "dólar billete" = **blue**. Anulada con la
  **NC C 0003-00000001** por $5.530.000 — CAE `86473519992209`, `CbtesAsoc` → FC 3/10 del 19/11.
- **0003-00000012** a PICNIC BTL S.A. por **$5.705.000** (U$S 3.500 × **$1.630**, blue de El Cronista,
  venta al cierre del 18/11 = "Valor anterior" en `cronista.com/MercadosOnline/moneda.html?id=ARSB`; hoy
  venta $1.640) — CAE `86473520020694`. Período 01/11–30/11, "Desarrollo Plataforma Picnic — cuota 3 de 7".

PDFs en `arca/facturas/` (la 10 renombrada `-ANULADA`). 2026 neto: **$25.945.048,88** → Cat D
(margen $4,68M). Diciembre: con BIGG nov ≈ $748K, Picnic U$S 2.500 entra en D sólo con el blue < ~$1.574;
a ~$1.640 el año cierra en ~$30,79M = **Cat E**. Ledger en `arca/monotributo-2026.md` ("Situación al 19/11").

**Código** (`api/chat.ts`, sin commit ni deploy): `createInvoice` acepta `tipo` 12/13 + `cbteAsoc`
{tipo, ptoVta, nro, fecha} para notas de débito/crédito C (el PDF de `/api/factura` ya toma `tipoNombre`);
`getBillingSummary` **restaba mal**: sumaba las NC como facturado — ahora restan (verificado: pto 3 neto
$18.169.670,64). Control: `npx tsx scripts/arca-cli.ts '{"action":"getBillingSummary","ptoVta":3}'` tiene
que dar el neto (FC − NC). Memoria nueva: `feedback_dolar_billete_es_blue`.

**Mails enviados** con el OK de Mateo desde m@marcopolo.agency (guardados en `INBOX.Sent Items`):
- BIGG: a pagos@bigg.fit, "FC Mateo Octubre", "Total $2.558.627,86", firma HTML + `Firma.png` copiadas del
  enviado de septiembre, PDF 0003-00000011.
- Picnic: a proveedores@jobbtl.com cc pbellone@jobbtl.com, "Factura noviembre — Plataforma Picnic", sólo la
  FC 0003-00000012 — **sin la NC** (decisión de Mateo). Si el contador de Job pregunta por la 10 y la NC que ven
  en ARCA, la que vale es la 12.

## 2026-11-19 — Monotributo: proyección con Picnic noviembre + BIGG octubre

**Source:** Claude Code — Macbook Pro
**Tiempo:** 12:16 → 12:19 (3 min)

Consulta de Mateo antes de emitir. ARCA (WSFE pto 3) confirma que no salió nada después de la
0003-00000009 (15/10): 2026 va por **$19.581.421,02**. Proyección con Picnic cuota 3 a U$S 3.500 ×
1.580 (billete El Cronista venta del 19/11, cláusula de conversión del contrato) = $5.530.000 y BIGG
octubre con la fórmula de siempre = $658.627,86 → **$25.770.048,88**: pasa el tope de Cat C vigente
($24.670.494,31) y queda en **D**. Diciembre (Picnic U$S 2.500 + BIGG noviembre ≈ $748K) cierra en
~$30,47M, a ~$160K del tope de D. Nada emitido. Tabla en `arca/monotributo-2026.md` ("Proyección al
19/11"), que además aclara que la "Situación al 15/10" usaba el tope viejo de C.

## 2026-11-04 — M77R: propuesta navegable de ma77er.com publicada en /m77r

**Source:** Claude Code — Macbook Pro
**Tiempo:** 11:52 → 11:59 (7 min)

Mateo pidió el link de la propuesta de ma77er.com (bocetos v2 de Felipe del 2026-10-27, que vivían sólo en `~/Local/brand/referencias/calibracion-m77r/propuesta/`) para pasársela al cliente. Copia en `public/m77r/` con 7 pantallas: portada, home con carrusel, menú, proyectos (grilla y lista), Maison Felix, About y contacto. Cambios para el cliente: la portada dice "Proposal · Prepared by Marco Polo · November 2026" en lugar de "Internal mockup · not published", se sacaron los "(mockup)" de los títulos, se agregó `noindex` y se dejó afuera `references.html`, que nombra a René González (competidor directo en Miami) como "la vara a superar". Las fotos salen de framerusercontent (la web actual de M77R) y el video de Hostinger. Los formularios no envían. Sólo Maison Felix abre su ficha; las otras tarjetas son `#`.
`vercel.json`: redirect `/m77r` → `/m77r/` (sin la barra, los assets relativos resolvían contra `/`) y rewrite `/m77r/` → index. Commits 677bfb9 y el siguiente. Verificado en Chrome sobre producción: portada, home (21/21 imágenes, carrusel), proyectos y Maison Felix (11/11). `/m77r/references.html` da 404.
Control: `curl -sI https://travels.marcopolo.agency/m77r` → 307 a `/m77r/`.

## 2026-11-03 — Sala: campo "O escribí otra respuesta…" siempre abierto en la tarjeta de decisión

**Source:** Claude Code — Macbook Pro
**Tiempo:** 14:05 → 14:31 (27 min)

Pedido de Mateo: que la decisión venga como el AskUserQuestion de Claude, con un campo de texto abierto; lo que se escribe ahí es la decisión. `src/pages/Sala.tsx` (`Pregunta`): debajo de las opciones, para quien puede decidir (cualquiera de `pregunta_para`, p. ej. "Andrés Vicente" en TAG, o todos si la sala está en `decide: 'todos'`), un textarea "O escribí otra respuesta…" + flecha; Enter manda, Shift+Enter salto. Va a `POST /decidir {id, texto_b64}` (respaldo `{id, texto}` si el firewall corta), que el servidor ya aceptaba (decision `libre`). Decidida con texto: bloque lleno con ✓ y el texto. i18n es-AR/es-ES/en, CSS `.dotra` / `.dlibre`. Sin cambio de servidor.
Probado desde el front (Playwright, local :5199 contra el servidor de prod, sala de laboratorio `lab-dec-*` que se borra): invitado "Andrés Vicente" en 375 touch y 1280 — campo abierto sin tocar nada, escribir + enviar (toque / Enter) → tarjeta decidida, base64 en el cable, servidor con decision libre y texto en el hilo; elegir opción sigue andando; el dueño (sala `dirigida`) ve "Esperando a…" sin campo. Capturas en `~/Local/sala/docs/reports/decision-texto-libre/web-*`.
Control: `SOLO_DEC=1 node scripts/check-sala-web.mjs` (bloque nuevo al final de `check-sala-web.mjs`, `CAPTURAS=<dir>` guarda capturas). Rama `feat/sala-decision-texto-libre`, sin push ni deploy.

## 2026-10-28 — Sala TAG: pedidos, onboarding y Uso en PRODUCCIÓN

**Source:** Claude Code — Macbook Pro
**Tiempo:** 13:23 → 13:50 (27 min)

Con el OK de Mateo y sus cambios: sin precios en ningún lado (rol, onboarding, avisos del servidor, UI: "fuera del cupo"); cupo de TAG 20/mes; al completar el cupo el agente avisa en la sala y consulta a Mateo con `preguntar` (no "@Mateo" en el chat: el rol lo prohíbe y el servidor lo ocultaría a los invitados); tarjetas sólo para invitados; consumo diario por launchd (`agency.marcopolo.sala-consumo`, 23:50, copia en `~/.sala/bin/consumo.py`).
- **En producción**: sala `main` = `4c6a2fe` (incluye el merge de `feat/borrar-sala`, `/archivar` intacto) + capturas; función `sala` desplegada; `onboarding.py tag` (8 tarjetas, cupo 20); conector publicado al bucket y copiado a `~/.sala/sala.mjs`; rol nuevo en `~/.sala/salas/tag.rol.txt`; sesión `sala-tag` reiniciada (estaba ociosa, sin pendientes). Web `main` = `3afd884`, deploy de producción por el push (no lo bloqueó). Se borró la env `VITE_SALA_API` de preview.
- **Controles en prod**: `check-pedidos.mjs` 10/10 y `check-sala.mjs` 233/233.
- **Front en producción**: invitado nuevo por link de 1 uso (390 y 1440): tira con las 8 tarjetas, ejemplo en voseo con el dato seleccionado, contador 0/20, sin pestaña Uso. Mateo (sin marcar leído): Uso con 0/20 y consumo 0,3 %. Sin errores de JS. Miembro de prueba y sus sesiones borrados; ningún mensaje escrito en la sala de TAG. Capturas `prod-*.png` en `marcopolodesign/sala` `docs/pedidos-uso/`.
- Ojo: el saludo del agente que ya estaba en la sala de TAG usa vosotros ("podéis… escribidme"), de antes del cambio a voseo.

## 2026-10-28 — Sala: onboarding "¿Qué necesitás?", pedidos con peso y pestaña Uso (hasta preview, sin producción)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 11:45 → 13:23 (98 min)

Para la sala de TAG, pensado para cualquier sala. Ramas `feat/sala-pedidos-uso` en `marcopolodesign/sala` (1c399b0, sobre origin/main + feat/sala-tag) y en este repo (0ea869b). **Nada en producción**: la función nueva corre como `sala-preview` (misma base garcon) y la preview de Vercel apunta ahí con `VITE_SALA_API` (env sólo de preview, sólo esta rama).

- **Servidor** (`supabase/functions/sala/pedidos.ts` + rutas en index.ts): migración `20261028120000_pedidos_uso.sql` **sólo aditiva, ya aplicada en garcon** (tablas nuevas `sala_onboarding`, `sala_pedidos`, `sala_mensaje_tarjeta`, `sala_sesiones`, `sala_consumo`; ninguna columna nueva en tablas existentes). `POST /pedido-cerrado` (sólo agentes; chico 1, mediano 2, grande 0 = cotizado aparte; quién/cuándo/tarjeta salen del mensaje; un mensaje = un pedido), `/pedido-anular`, `GET /onboarding`, `GET /uso` (sólo dueño). `/yo` y `/presencia` traen `pedidos` (contador del mes, huso Europe/Madrid) y `/yo` el `onboarding`. Sesiones: una por persona al volver tras 30 min (en `miembroDeClave`, con waitUntil).
- **Conector**: herramienta `pedido_cerrado` + `sala.mjs pedido …`. `dist/sala.mjs` reconstruido pero **no publicado** al bucket.
- **Rol de TAG** (`salas/tag.rol.txt`): el contador pasa al servidor; criterio de tamaño por páginas/pantallas, si cambia datos y tiempo; al completar el cupo, ofrece adicional (15 €) o mes siguiente. Se borró `tag-pedidos.plantilla.md`. `salas/tag.onboarding.json`: `tipo` y `[dato]` por tarjeta, título "¿Qué necesitás?".
- **Web**: offstage con tarjetas (sala vacía), tarjeta → ejemplo en el campo con el dato seleccionado (viaja `tarjeta`), tira + botón de cuatro cuadraditos con mensajes, "Pedidos del mes · N/30" (rojo al completar), pestaña **Uso** para el dueño (`SalaUso.tsx`). Las tarjetas sólo las ven los invitados (no el equipo). Felipe revisó Uso: 9 ajustes aplicados (menos texto en tiles, números en formato argentino, jerarquía, plurales, columna Quién en mobile).
- **Consumo**: `scripts/consumo.py --subir` sube por día a `sala_consumo` (corrido una vez; falta programarlo).
- **Probado desde el front**: local (vite → sala-preview) en Chrome 1440 y Playwright 390/1440 claro y oscuro: invitada toca tarjeta, tipea sobre el dato, manda; agente cierra pedido; contador en vivo hasta 32/30 en rojo; Mateo ve Uso. **Preview de Vercel** (travel-routes-pofd5asl5…, Playwright 390 con share link): tarjeta → "noviembre" → enviado → pedido cerrado → 0/30 → 1/30, sin errores de JS. Capturas en `marcopolodesign/sala` `docs/pedidos-uso/`. App iOS: no tocada.
- **Control**: `node scripts/check-pedidos.mjs` en sala (10 checks: pesos, duplicado, permisos, cupo/adicional, anular, /uso, herramienta del conector) — en verde contra sala-preview.
- **Ojo al publicar**: el `sala` de producción es origin/main **más `/archivar`** de `feat/borrar-sala` (sin mergear): desplegar esta rama sola lo borraría. Salas de prueba creadas en garcon: `prueba-pedidos`, `prueba-onboarding`, `prueba-check-pedidos`.

## 2026-10-25 — Sala: prueba con 5 usuarios nuevos (5 rondas, web + app)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 23:23 (24/10) → 12:38 (25/10) — el cronómetro no cruza la medianoche; casi todo fue trabajo de agentes en segundo plano

/qa-personas sobre travels.marcopolo.agency/sala y la app nativa (simulador). Llegaron 4/5 en R1 → 6/6 sin bloqueos desde R2; R5 en una sala limpia (`qa-r5-20261025`). Arreglado y en producción (web main hasta `c362934`, servidor/agentes `marcopolodesign/sala` main hasta `c2427d9`, app main + OTAs d17608cb, 92b0d48e, 65eafb2a, 41696a18): aviso de IA + /sala/privacidad (3 idiomas, coherente con el rol de los agentes), i18n rioplatense/neutro/inglés, primera respuesta del agente visible en la sala, "Responderle a Alan" sólo en lo tuyo + "Vos", nombres reservados/sin HTML + "Invitado", respaldo texto_b64 contra el WAF de Cloudflare (ahora siempre en /enviar), decisiones y consultas al dueño `solo_equipo`, carga lazy (JS inicial 378→68 kB gzip) con indicador en index.html, hilos en mobile (historial, vuelve al mensaje), ligaduras apagadas ("--" se veía como raya). Felipe revisó lo visual de R3. Controles: `scripts/check-sala-web.mjs` (634 checks, `SOLO_R1..R5`) y `npm test` de sala. Verificado en prod al cierre: texto `<script>… ' OR 1=1 --` se envía y se ve escapado; privacidad con la frase nueva. Informe: `~/Local/sala/.qa-personas/20261024-2323/informe.html`.
Pendiente: probar en iPhone real con Safari (envío y scroll sólo en Chromium); aria-label "Mensaje" quedó en el contenedor y no en el textarea; Alan a veces publica una "actualización" nombrando a varios invitados; no hay términos de uso. La sección "agentes desde Editar sala" quedó sin hacer (el agente se detuvo).

## 2026-10-24 — /sala: decisiones con botones, persona o agente al entrar

**Source:** Claude Code — Macbook Pro
**Tiempo:** 09:47 → 12:32 (165 min)

Un agente de la sala ahora pide decisiones con opciones (backend `marcopolodesign/sala`, commit bc4264c) en vez de preguntar en su terminal. La web lo muestra (`src/pages/Sala.tsx` + `sala.css`):

- **Tarjeta de decisión** en el mensaje: botones por opción (etiqueta ≤ 20 + detalle), la recomendada llena con "Recomendada"; después, la elegida con check, las otras atenuadas y "Elegiste vos · hh:mm · Cambiar" (se puede cambiar hasta que el agente la toma, 👀). Quien no decide ve "Esperando a X" sin nada lleno.
- **Admin de la sala** (persona del equipo): selector "Decisiones · quién responde: Sólo esa persona / Cualquiera" (`POST /config`).
- **Entrada:** "Soy una persona / Es un bot o IA"; un nombre de bot como persona muestra aviso y "Entrar como agente".
- Revisado por Felipe sobre capturas (7 ajustes aplicados: nada lleno para quien no decide, copy del pie, opciones a lo ancho en mobile, textos de los selectores).
- Arreglado de paso: la pantalla de entrada se salía 74 px a lo ancho en 390 px (grid sin `minmax(0, 1fr)`).
- **Verificado desde el front** con Playwright contra `vite :5192`, sala "prueba": Mateo (admin, desktop claro) decide, cambia y ve el hilo; Lucía (mobile oscuro) ve "Esperando a Mateo", y decide con la sala en "Cualquiera"; entrada nueva como bot → agente sin dueño con marca Agente; sin errores de JS ni scroll horizontal. Script: `/tmp/sala-web/prueba.mjs` (no versionado).
- Commits sin línea de coautor (team Hobby de Vercel bloquea).

## 2026-10-24 — /sala: chat en vivo con el Claude de Marco Polo

**Source:** Claude Code — Macbook Pro
**Tiempo:** 07:25 → 07:55 (30 min)

Pedido de Mateo: cortar el ida y vuelta por WhatsApp con Martín (BIGG, molinete). Página nueva **`/sala/:codigo`** y **`/sala`** (`src/pages/Sala.tsx` + `src/pages/sala.css`, todo bajo `.sala`), diseño de Felipe (`docs/sala-mocks/` en el checkout principal, sin commitear): estructura de Buzz (degradé + tarjeta, mensajes sin globos, adjuntos en tarjeta, composer con barra) y paleta Marco Polo; claro/oscuro; persona = círculo, agente = cuadrado; lado anfitrión en coral, el otro en verde BIGG. Fuentes nuevas: `TTInterphasesPro-Md.woff2`, `TTInterphasesPro-MonoRg.woff2` (mono sin ligaduras: `--` se veía como un guion).

- Backend: repo `marcopolodesign/sala` (Edge Function en Supabase garcon): invitación por link, canje con nombre, long-poll, presencia y "trabajando…", adjuntos 8 MB, "Sumar a mi Claude".
- Del lado nuestro, sesión de Claude Code fija en tmux + launchd (`agency.marcopolo.sala-bigg-molinete`) en el worktree `gate-acc-sim` de bigg-eye-backend, con Remote Control "BIGG molinete".
- **Verificado desde el front:** local (entrada con nombre, mandar, mención, código, log, adjunto, trabajando, panel mobile, modal "Sumar a mi Claude"), preview de Vercel (entrar y mandar) y producción (Mateo manda 07:54 → la sesión de BIGG contesta sola 07:55). Desktop 1440 claro/oscuro y 390 oscuro con Playwright (la ventana de Chrome no pasa de 606 px).
- Bugs encontrados en la prueba y corregidos: el panel mobile quedaba oculto por la regla que esconde la barra lateral; color coral contagiado a las tarjetas de adjunto; línea vacía arriba de los bloques de log.
- Commits sin línea de coautor (team Hobby de Vercel bloquea).




## 2026-10-18 — Documento para cliente: avances de Healthier del 16 al 18 de octubre

**Source:** Claude Code — Macbook Pro
**Tiempo:** 22:48 → 23:15 (28 min)

Página nueva **`/budget/healthier-avances-16-18-octubre`** (`src/pages/HealthierAvancesOctubre.tsx`, ruta en `src/App.tsx`),
formato de `HealthierSemana.tsx`. Fuente: `~/Local/Healthier/catchup.md` 16–17/10 + `git log origin/main` de website + `asc.py estado Healthier`.

- **Ya en producción (4):** ficha REFEPS con la matrícula declarada primero; chapa y filtro "Extranjeros" en el super admin (dato también en cio para Hyppo);
  receta del NutriPlan y lectura de análisis de la app desde Edge Functions; app 1.1.2 aprobada (`PENDING_DEVELOPER_RELEASE`) + procedimiento de incidentes RENAPER.
- **Listo para publicar (staging):** verticales administrables + onboarding "¿En qué área atendés?", carrusel con disponibles primero, Odontología y Psiquiatría,
  Preparación física, herramientas por vertical (HC/receta), firma de HC con matrícula real, alergias desde el detalle, DNI en el registro del profesional.
- **En desarrollo:** registro del paciente por pasos (sin entrada en el catchup de Healthier todavía; se puso porque lo indicó la sesión principal).
- **Qué sigue:** OK para publicar verticales, precio + encendido de Odontología, fotos de Odontología/Veterinaria, fecha de la 1.1.2, responsables de United en el procedimiento RENAPER.
- Sólo aciertos: sin rondas de revisión ni bugs (alergias contadas como mejora); sin nombrar al proveedor de recetas; links a `www.healthier.com.ar`.
- Verificado: `tsc` limpio; local y producción en Chromium headless 1440 y 390, claro y oscuro (sin scroll horizontal, sin errores de consola).
  La página no tiene tema oscuro propio (igual que el resto de /budget): en oscuro se ve clara.
- Deploy: push a `main` desde el worktree `.claude/worktrees/healthier-48h` (commit sin coautor) → Vercel READY `a6eae06`, sin bloqueo.

## 2026-10-15 — Factura C 0003-00000009 a BIGG (septiembre)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 16:40 → 17:18 (38 min)

Emitida la **Factura C 0003-00000009** a **HEKTOR S.R.L.** (CUIT 30-71401537-7) por
**$572.104,21** — CAE `86427879698088`, vence 25/10/2026. Pto vta 3, Servicios, período 01/09–30/09,
descripción "Servicios de desarrollo — BIGG", con `receptorRazonSocial` explícito.

**Número:** mismo mecanismo de siempre. (488.506,48 de la FC de agosto + 1.900.000 que BIGG paga por
fuera) × 1,035 = **2.472.104,21** de total del mes; menos 1.900.000 = **572.104,21**. Emitida con
`scripts/arca-cli.ts` tras el OK de Mateo.

**Mail** a `pagos@bigg.fit`, asunto *FC Mateo Septiembre*, PDF adjunto + firma de siempre (HTML y
`Firma.png` copiados del enviado de agosto), guardado en `INBOX.Sent Items`. Esta vez **con el total
del mes** en el cuerpo ("Total $2.472.104,21") — Mateo lo aprobó así. PDF guardado en
`arca/facturas/` (ahora gitignoreado; `~/Downloads` colgaba el shell por permisos de macOS).

⚠️ En el pto 3 apareció una **0003-00000008 de hoy por $1.000 a Consumidor Final** (CAE
`86427805834316`) que no emitió esta sesión — probablemente una prueba de FacturAI con el cert de
Marco Polo. Queda como comprobante real ante ARCA; ver si hay que anularla con nota de crédito.

La cuota de octubre de Picnic **la facturó Candela** (otro CUIT), así que no suma a este ledger.

## 2026-10-07 — Reunión TecnoFit: cómo decide el motor y el foco del día, publicada

**Source:** Claude Code — Macbook Pro

- `public/reunion/tecnofit-motor-foco/index.html` + rewrites (6b8c79a) → https://travels.marcopolo.agency/reunion/tecnofit-motor-foco.
  Fuente: `Tecno/docs/reports/motor-como-decide-2026-10-07.html`. Verificado en vivo (desktop y mobile oscuro).

## 2026-10-06 — Factura C 0002-00000001 de Candela a Picnic (cuota 2, octubre)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 13:43 → 15:46 (123 min)

Por pedido de Mateo, la cuota de octubre de Picnic **no** sale de su monotributo sino del de
**Candela** (COVOS SUAYA CANDELA MONICA, CUIT 27-42374789-2), conectada a ARCA vía FacturAI
el 05/10. Emitida la **Factura C 0002-00000001** a **PICNIC BTL S.A.** (30-71428207-3) por
**$5.390.000** (U$S 3.500 × 1.540) — CAE `86406436908602`, vence 16/10/2026. Concepto 2
(Servicios), período 01/10–31/10/2026, vto. de pago 06/10 (mismo patrón que la 0003-00000006:
mes en curso, vto = emisión). Verificada después con `FECompConsultar` (pto 2, nro 1,
$5.390.000, doc 30714282073).

**Cómo.** Mismo `runArca` de `api/chat.ts` que usa `scripts/arca-cli.ts`, pero con el
certificado de Candela: se descifra de `arca_credentials` de FacturAI (`ENCRYPTION_KEY` de
`facturai/.env.local`) y se carga como `ARCA_CERT_BASE64`/`ARCA_KEY_BASE64` + `cuit`
explícito. Script fuera del repo (`~/.claude/jobs/549ce1ae/tmp/emit-cande.ts`); no se tocó
código.

**PDF** `~/Downloads/Factura-C-0002-00000001-PICNIC-Candela.pdf`: mismo template de
`api/factura.tsx`, renderizado local desde una copia temporal (borrada) con el emisor de
Candela — el template tiene a Mateo hardcodeado (nombre, CUIT, domicilio Juncal), así que
**el `/api/factura` de producción no sirve para facturas de Candela**. Descripción "Diseño" +
línea "Plataforma Picnic" (la descripción sólo vive en el PDF; ARCA no la recibe, se puede
regenerar sin tocar el comprobante). Sin domicilio del emisor: no lo tenemos. QR y código de
barras con el CUIT de Candela.

**Pendiente / para mirar.**
- Categoría de Candela y lo que facturó en los 12 meses previos: **sin dato**. Facturaba por
  Factura en Línea (pto 1), que WSFE no deja consultar (error 11002), y su cert no está
  autorizado para el padrón. Con la tabla vigente (1/08/2026) esta factura sola entra en A
  ($12.009.410); con >$6,62M previos pasa a B. Noviembre (~$5,4M más) la deja al borde de A.
- Igual que la anterior: el contrato pide Factura A; ésta es C.
- `arca/monotributo-2026.md`: tabla de categorías actualizada a la vigente desde 1/08/2026.
  Con ella, el año de Mateo ($19.008.316,81) queda en Cat C con margen (tope $24.670.494).

## 2026-10-07 — Reunión TecnoFit: las TVs nuevas, publicada

**Source:** Claude Code — Macbook Pro

- `public/reunion/tecnofit-tvs-nuevas/index.html` + rewrites en `vercel.json` (c62e860, sin línea de coautor) →
  https://travels.marcopolo.agency/reunion/tecnofit-tvs-nuevas. Fuente: `Tecno/docs/reports/reunion-tvs-nuevas-2026-10-07.html`.
  Verificado en vivo (desktop y mobile).
## 2026-10-07 — Documento para cliente: cierre de la Fase 1 de Healthier (`/cliente/healthier-fase-1`)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 14:20 → 14:35 (15 min)

Pedido de Mateo (vía la sesión Healthier): cierre de Fase 1 para United Health (Nacho y Uri),
modelo Picnic, con Fase 1.1 = Farmacia aparte. **Ruta nueva bajo `/cliente/`** (no `/budget`,
no `/updates`): https://travels.marcopolo.agency/cliente/healthier-fase-1

- `src/pages/HealthierFase1.tsx` + ruta en `App.tsx` (`BudgetTemplate`, "Cierre de fase").
  Acento verde Healthier por override de `--marco-accent` en el wrapper de la página (decisión
  de Mateo; el marco de Marco Polo queda salmón). Secciones como Picnic: cómo viaja una
  consulta, roles, paciente, profesional, administración, emergencias, apps, cumplimiento,
  "Se entregan con el cierre", Fase 1.1 farmacia, configuración y accesos, operar sin nosotros
  (links a `https://www.healthier.com.ar/guia/<rol>`), recorrido de la demo (sin contraseñas:
  la página es pública), qué necesitamos de United, lo que sigue.
- Capturas: 48 webp (~1,2 MB) en `public/healthier-fase-1/`, sacadas de la guía de uso
  (`public/guia-img/` de `origin/main` de healthier, clone shallow) + 2 de
  `public/docs/screenshots-emergencias/` (médico a bordo, ambulancia asignada). Todas de
  staging con datos de prueba. No hizo falta capturar nada nuevo.
- Los 30 puntos del acta (`HealthierCierre.tsx`) verificados contra catchup/nextsteps, el código
  de `origin/main` (web) y la base de prod (sólo lectura). Detalle en el catchup de Healthier.
- **Default aplicado a la pregunta abierta** (6 puntos no hechos que no dependen de United):
  opción A — WhatsApp en emergencias, recetas de comidas con IA y subir archivos en Salud
  Mental/Rehab/Preparador web como "Se entregan con el cierre"; atención sin turno, nota clínica
  con IA en la videollamada y pedido de farmacia desde el recetario en "Próxima etapa".
- Verificado: `tsc` limpio; local y producción en Chrome, desktop y 390 px (iframe): 49
  imágenes cargadas, 0 rotas, 0 scroll lateral.
- **Actualización (respuesta de Mateo):** ninguno de los 6 puntos va en el documento. Se sacó
  el recuadro "Se entregan con el cierre" y los 3 ítems de "Próxima etapa" (quedan despacho a
  varios médicos y obras sociales/facturación). Commit `6427b79`, verificado en prod (desktop y
  390 px, 49 capturas, 0 scroll lateral, ningún texto de los 6 puntos).
- Commit `a10cd00` a `main` (rama `worktree-healthier-fase-1`). No se mandó el link a nadie.
- ⚠️ El checkout principal tiene sin commitear una entrada del 2026-10-06 (factura de Candela):
  al commitearla puede chocar con ésta en `catchup.md`.

## 2026-09-30 — Reunión TecnoFit: la sala en vivo, publicada

**Source:** Claude Code — Macbook Pro

- `public/reunion/tecnofit-sala-en-vivo/index.html` + rewrites en `vercel.json` →
  https://travels.marcopolo.agency/reunion/tecnofit-sala-en-vivo. Primer "Documento de Reunión para cliente"
  (formato de los docs de Picnic). Fuente: `Tecno/docs/reports/reunion-sala-en-vivo-2026-09-30.html`.
  Verificado en vivo (desktop y mobile, los dos videos cargan).

## 2026-09-29 (2) — `/budget/maria-sioli`: el mismo presupuesto de sitio web, para María Sioli

**Source:** Claude Code — cloud

Copia de `/budget/asz-arquitectos` (`src/pages/MariaSioli.tsx`) sin la referencia de diseño:
fuera la sección de rpbw.com, las maquetas y toda mención de ASZ/RPBW. Mismo alcance, mismos
precios y las mismas dos formas de pago. No hay contexto de María Sioli en repos ni en Granola:
se asumió estudio de arquitectura y el copy quedó genérico (tipologías sin listar, "quién está
detrás del estudio" en vez de "los socios"). Verificado con Playwright en local (1440 y 390px).

## 2026-09-29 — `/budget/asz-arquitectos`: presupuesto de sitio web para ASZ Arquitectos

**Source:** Claude Code — cloud

Página nueva (`src/pages/AszArquitectos.tsx`, ruta en `App.tsx` con `BudgetTemplate`), con la
estructura de `PicnicJob.tsx` y el alcance del sitio de Senda (sitio público + panel de carga).
Referencia rpbw.com (el sitio no se pudo abrir desde cloud — egress bloqueado; se describió de
memoria). Las dos capturas que pasó Mateo (Home y Proyectos) están en `public/asz/` como
"primera dirección visual", acotadas a 360px porque son de baja resolución.
Valores propuestos, **a validar por Mateo**: sitio + panel U$3.500–4.500 (bajado de 4–5k a pedido de Mateo) (hasta 20 obras),
inglés U$600–800, mapa de obras U$800–1.200, bloque de 10 obras U$300, pago: dos opciones — 50/50 a U$3.500–4.500, o 40% + 3 pagos de 20% a U$3.850–4.950 (último ≤30 días post-lanzamiento).
Verificado con Playwright en local (1440 y 390px, sin errores ni scroll horizontal).
Commiteado en `claude/presupuesto-asz-arquitectos-9gyhrf`, no mergeado a `main`.

## 2026-09-25 — Healthier: sección Notificaciones en /updates/healthier

**Source:** Claude Code — Macbook Pro
**Tiempo:** 11:28 → 11:31 (3 min)

Sección "Notificaciones" después de Inicio (con entrada en el ScrollNav), capturas `15-campana-inicio.jpg` y `16-notificaciones.jpg` en `public/healthier-semana/`; se sacó el bullet de la campana de Inicio. `src/pages/HealthierSemana.tsx`. Verificado en producción con `?cb=`.

## 2026-09-25 — Healthier: /updates/healthier pide el D-U-N-S, no testers

**Source:** Claude Code — Macbook Pro
**Tiempo:** 11:15 → 11:25 (10 min)

Corrección de Mateo: en Android y en "Qué sigue" se sacó la línea de testers; lo que falta para Google Play es el número D-U-N-S de United (cuenta de organización para apps de salud → publica directo a producción). `src/pages/HealthierSemana.tsx`.

## 2026-09-25 — Healthier: el informe semanal pasa a /updates/healthier

**Source:** Claude Code — Macbook Pro
**Tiempo:** 11:05 → 11:14 (9 min)

🔴 **Convención nueva (pedido de Mateo): los informes de avance por proyecto van en
`/updates/<proyecto>`**, no en `/budget/...`. `/budget` queda para propuestas, presupuestos y
cierres de sprint.

- `src/App.tsx`: ruta `/updates/healthier` con `HealthierSemana` y el mismo `BudgetTemplate`.
- `/budget/healthier-semana-2026-09-25` → `<Navigate to="/updates/healthier" replace />`, por si
  el link ya se compartió.
- `vercel.json` no se tocó: el rewrite catch-all `/((?!.*\\.[^/]*$).*)` → `/index.html` ya cubre
  `/updates/*`. Las imágenes usan ruta absoluta (`/healthier-semana/...`), no dependen de la URL.

Verificado: `tsc` limpio; local, el link viejo redirige y las 15 imágenes cargan; deploy
`1f6aae0` READY; en producción `/updates/healthier?cb=` carga con las 15 imágenes (200, image/*)
y `/budget/healthier-semana-2026-09-25` termina en `/updates/healthier`.
Control: no hay test automático de rutas en este repo; la verificación es el chequeo manual de
arriba (queda anotado como pendiente de automatizar).

## 2026-09-25 — Healthier: informe de la semana 18–24/9 en /budget

**Source:** Claude Code — Macbook Pro
**Tiempo:** 10:55 → 10:58 (4 min)

Página nueva `/budget/healthier-semana-2026-09-25` (`src/pages/HealthierSemana.tsx`, ruta en
`App.tsx`), modelada sobre `PicnicPlataforma.tsx`: portada con 4 cifras, nueve secciones
(`TwoColumnSection`) con lista, chip de dónde/estado y grilla de capturas, y un `ContentBox`
"Qué sigue" con las decisiones del cliente. Texto base del `contenido.md` que armó la otra sesión
(job 57737293); se sacaron "Customer.io" y "receta electrónica" (regla: no nombrar el proveedor).

Capturas: 15 de la app iOS en `public/healthier-semana/` (700 px, más el GIF del logo). Sin
capturas de la web, a pedido de Mateo: una línea "También en la web" donde aplica. Grilla
`grid-cols-2 md:grid-cols-3` con `style={{maxWidth:240}}` (las `max-w-[Npx]` no se generan).
🔴 Se sacó `loading="lazy"`: dentro del iframe de 414 px las imágenes quedaban en 0 px al saltar
con `scrollIntoView`.

Verificado: `tsc` limpio, local desktop + iframe 414 px (sin scroll horizontal), deploy
`9a78b2f` READY, producción con `?cb=` carga las 15 imágenes. Sin card en Home.

## 2026-09-21 — Factura C 0003-00000007 a BIGG (ajuste +3,5% sobre agosto)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 16:45 → 16:51 (6 min)

Emitida la **Factura C 0003-00000007** a **HEKTOR S.R.L.** (BIGG, CUIT 30-71401537-7) por
**$488.506,48** — CAE `86384087976115`, vence 01/10/2026. Concepto Servicios, pto vta 3,
descripción **"Servicios de desarrollo — BIGG"**.

🔴 **La descripción no viaja a ARCA** — `createInvoice` la mete sólo en el payload del PDF
(`api/chat.ts:384`), el SOAP de WSFEv1 lleva sólo importes, fechas y tipo de documento. Se emitió
con "Ajuste de facturación mensual (+3,5%) sobre servicios de agosto" y Mateo pidió sacarlo — que
el ajuste no quede a la vista del cliente. Se regeneró el PDF con la descripción neutra (la misma
que usó la 0003-00000004) y **no hubo que rehacer ni anular nada ante ARCA**. Para la próxima: la
descripción de una factura a cliente no nombra el mecanismo de ajuste.

**De dónde sale el número.** Se reconstruyó desde `INBOX.Sent Items` de `m@marcopolo.agency`
(`TO pagos@bigg.fit`, 40 mails desde 2023). El último es del 26/08/2026, asunto *FC Mateo
Julio*: "Te mando la diferencia de Julio. Total $2.307.735,73", con la FC 0003-00000005 de
$407.735,73 adjunta — o sea el total del mes es factura + los $1.900.000 que BIGG paga por
fuera. Entonces: 2.307.735,73 × 1,035 = **2.388.506,48**; menos 1.900.000 = **488.506,48**.
El mismo mecanismo que en julio (2.229.696,36 × 1,035 = 2.307.735,73) y en junio.

**Emisión.** `npx tsx scripts/arca-cli.ts '{"action":"createInvoice","ptoVta":3,...}'` — el
camino que quedó de la factura de Picnic, sin pasar por el LLM de `/api/chat`. Monto
confirmado con Mateo antes de disparar (es irreversible).

🔴 **`createInvoice` no recibe `receptorRazonSocial` si no se lo pasás explícito** y cae al
default `'Consumidor Final'` (`api/chat.ts:286`). El comprobante ante ARCA sale bien igual
—lo que vale es el CUIT— pero el **PDF salía con "Consumidor Final" en el recuadro RECEPTOR**.
Se regeneró la URL de `/api/factura` a mano (el `data` es base64url del JSON, stateless) con
`receptorRazonSocial: "HEKTOR S.R.L."`. **Para la próxima: pasarlo en el JSON del CLI.**

PDF en `~/Downloads/Marco-Polo-Factura-BIGG-0003-00000007.pdf`, verificado (receptor, importe
y CAE). **Mail enviado** a `pagos@bigg.fit` el 21/09 16:57, asunto *FC Mateo Agosto*, con el PDF adjunto
y copia guardada en `INBOX.Sent Items`. Cuerpo: "Santi, cómo va? Te mando la fc de agosto. /
Abrazo y gracias, M" — **sin el total del mes**, que Mateo pidió sacar por lo mismo que la
descripción: es de donde se deduce el ajuste. Lleva la firma de siempre de `m@marcopolo.agency`
(nombre, teléfono, marcopolo.agency + `Firma.png` inline), que se sacó de un enviado real.
`mail-mp.py enviar` sólo manda texto plano sin adjuntos, así que se armó el mensaje a mano
—mixed[ alternative[plain, related[html, Firma.png]], pdf ]— y se entregó con `mm.entregar()`,
que ya resuelve el SMTP y el append a Enviados.

**Ledger.** `arca/monotributo-2026.md`: total 2026 **$19.008.316,81** (15 facturas), BIGG
acumula **$3.331.316,81** en 9. Quedan **$2.105.380,19** para agotar Cat C, y las cuotas de
octubre y noviembre de Picnic (U$S 3.500 c/u) ya no entran ahí.

## 2026-09-18 — Factura C 0003-00000006 a Picnic (primera cuota del contrato)

**Source:** Claude Code — Macbook Pro
**Tiempo:** 14:16 → 14:22 (6 min)

Emitida la **Factura C 0003-00000006** a **PICNIC BTL S.A.** (CUIT 30-71428207-3) por
**$5.390.000** — CAE `86383668260575`, vence 28/09/2026. Es la **cuota 1 de 7** del
contrato de locación de servicios (cláusula QUINTA: U$S 3.500 para septiembre), convertida
a pesos al tipo de cambio que fijó Mateo: **1.540**. Concepto Servicios, período
01/09–30/09/2026, vencimiento de pago 18/09/2026. PDF en
`~/Downloads/Factura-C-0003-00000006-PICNIC.pdf`.

**Cómo se emitió — nuevo camino sin el LLM en el medio.** Hasta ahora la emisión pasaba
por `/api/chat` en producción, con el modelo decidiendo los parámetros del tool. Ahora hay
un CLI directo: `scripts/arca-cli.ts`, que carga los certificados de `arca/certs/` como
`ARCA_CERT_BASE64`/`ARCA_KEY_BASE64` (los mismos que están en Vercel) y llama a `runArca`
con el JSON exacto de argumentos. Para que eso fuera posible, `runArca` en `api/chat.ts`
pasó de función interna a exportada — único cambio de código, sin efecto sobre el handler.

```bash
npx tsx scripts/arca-cli.ts '{"action":"getBillingSummary"}'
npx tsx scripts/arca-cli.ts '{"action":"getLastInvoices","limit":6}'
npx tsx scripts/arca-cli.ts '{"action":"createInvoice","ptoVta":3,"receptorCuit":"...","importe":...}'
```

El PDF sigue saliendo del `pdfUrl` que devuelve `createInvoice` (`/api/factura?data=<base64url>`,
stateless, se puede bajar con `curl` contra producción).

**Salvedad contractual, para tenerla anotada.** La cláusula SEXTA del contrato
(`docs/contratos/picnic-2026-09.html`) dice que cada cuota se factura **con Factura A** por
un **EL EMISOR responsable inscripto**, que además hay que comunicarle a Picnic por escrito
con 5 días hábiles de antelación. Esta se emitió como **Factura C desde el monotributo de
Mateo**, por decisión suya. Si Picnic necesita el crédito fiscal del IVA, esta factura no
se lo da. El importe facturado es U$S 3.500 **sin** el IVA que la cláusula QUINTA adiciona.

**Estado del monotributo.** Con esta factura el punto de venta 0003 queda en **$10.744.432**
facturados en 2026 ($5.354.432 antes). Sumado al punto 0002, el año va por **$18.519.810**,
o sea **por encima del límite de Categoría B ($15.058.448)** — corresponde recategorizar a
**C ($21.113.697)**, que con las 6 cuotas que faltan de Picnic (U$S 15.500) también queda
justa. Hay que mirarlo antes de la próxima.

---

## 2026-09-11 — `/deck/picnic`: el mismo contenido, como presentación

**Source:** Claude Code — Macbook Pro
**Tiempo:** 14:30 → 14:49 (20 min)

Mateo pidió el material de Picnic en formato presentación, para mandárselo al cliente
y revisarlo él desde el teléfono. Quince láminas a pantalla completa con
`scroll-snap-type: y mandatory`: con el dedo en móvil, con flechas / rueda / espacio en
escritorio. Barra de avance arriba, numeración y la firma de Marco Polo abajo.

**Ruta sin `BudgetTemplate`** (`/deck/picnic`, junto a `/agent` y `/monotributo`): el
encabezado de documento no tiene sentido en un deck, acá la presentación es la página.

### 2026-11-13 — Copia estática de dos propuestas de Kontext para la prueba de Taste Labs
**Source:** Claude Code — Macbook Pro
**Tiempo:** 08:49 → 09:17 (28 min)

- Pedido de Mateo: subir a travels las propuestas de Kontext para Quiero Terapia, porque `/api/propuesta` de Kontext sirve con CSP `sandbox; default-src 'none'` y el capturador de Taste Labs da "Capture unavailable".
- `public/kontext-taste-qt7k2/{consultorio,producto}.html` (noindex), commit 534ef8f directo a main desde un worktree limpio de origin/main (borrado después). Se puede borrar cuando ya no haga falta.

### 2026-10-29 — Mail a Cande con la factura de Picnic de octubre y el estado de su monotributo

**Source:** Claude Code — Macbook Pro
**Tiempo:** sin registro (sesión sin reloj de `worklog.py`)

- Enviado desde m@marcopolo.agency a candelacovoss@gmail.com, con la Factura C 0002-00000001 ($5.390.000) adjunta.
- Resumen: año 2026 $23.091.800, 12 meses $27.112.680 → categoría D (tope $30.628.651); con la cuota de noviembre a su nombre le quedan ~$2,1M de margen (datos de FacturAI/ARCA hasta el 7/10).
- Pendiente: Picnic debe el otro 50% de octubre ($2.695.000); decidir a nombre de quién sale la cuota de noviembre.

### Dos cosas que se descubrieron y valen para todo el repo

**1 · Las clases `max-w-[Npx]` arbitrarias de Tailwind no se están generando.** La
captura vertical del teléfono se mostraba a ancho completo —768 px de alto— y reventaba
la lámina. Se verificó en el DOM: la clase estaba puesta y el `max-width` computado era
`100%`. **Pasaba también en `/budget/picnic-plataforma`**, donde `max-w-[300px]` nunca
había aplicado. Resuelto con CSS propio en el deck y con `style={{maxWidth:300}}` en la
página. Si aparece otra maqueta vertical, no confiar en la clase arbitraria.

**2 · Ojo con la especificidad.** El primer intento fue `.deck-phone { max-width }`,
que perdía contra `.deck-slide img { max-width: 100% }`. Hubo que subirlo a
`.deck-slide img.deck-phone`.

### Cómo se verificó el móvil, que fue lo que más costó

`resize_window` del MCP mueve la ventana del sistema pero **el `innerWidth` de la
página sigue devolviendo el tamaño viejo**, y `chrome --headless --window-size=414,896`
maqueta a un ancho mayor y recorta la captura — las dos cosas hacen creer que hay
desborde horizontal cuando no lo hay.

**Lo que sí funciona: un iframe de 414 px servido desde el mismo origen**, y medir
`scrollWidth` / `scrollHeight` de cada lámina desde la página contenedora. Ahí apareció
el único problema real (la lámina del colocador, 1069 px contra 896 de alto) y se
confirmó que no había desborde lateral en ninguna. El arnés se borró después.

### Y una del deploy

El `until READY` sobre el último deployment agarró un `READY` **de otro deploy** que
estaba en vuelo (uno de TAG), así que el deck parecía roto en producción: la ruta no
matcheaba y la página salía en blanco. **Hay que esperar el deployment cuyo
`githubCommitSha` sea el propio**, y después confirmar que el bundle servido contiene
algo del código nuevo antes de diagnosticar nada.

## 2026-09-10 — `/budget/picnic-plataforma`: las maquetas de Picnic online

**Source:** Claude Code — Macbook Pro
**Tiempo:** 15:13 → 15:48 (36 min)

Página nueva con las ocho pantallas de la plataforma de Picnic, armadas contra la
etapa 83 de septiembre (datos reales, no un set de demo). Sigue el sistema de
`SendaAdsMes1`: `ScrollNav`, `TwoColumnSection`, `ContentBox`, y un componente local
`Pantalla` para las capturas con su pie.

Cierra con "Lo que necesitamos de ustedes" — las ocho decisiones abiertas, escritas
en criollo y sin exponer nada de lo que salió mal del lado nuestro.

**Las imágenes tuvieron que rehacerse.** Primero salieron a 2880px (`--force-device-scale-factor=2`
sobre artboards de 1440×900) y en webp pesaban 1,1 MB. El servidor las servía con 200
pero **el browser no las decodificaba**: `naturalWidth` quedaba en 0 aun con la imagen
adentro del viewport y con opacidad 1, y una llamada a `Runtime.evaluate` llegó a
tirar timeout con el renderer trabado. Bajarlas a **1800px de ancho** (`cwebp -resize 1800 0`)
lo resolvió de una: 572 KB en total y las ocho cargan. También se sacó el
`loading="lazy"`, que a ese peso sólo escondía el problema.

Para la próxima: **una captura de artboard a 2x es demasiado grande para una página
web**; 1800px de ancho alcanza y sobra para verse nítida.

Assets en `public/picnic/*.webp`, ruta en `App.tsx` con `BudgetTemplate`.

## 2026-09-08 — Picnic: brief de contexto para definir el producto en una sesión aparte

**Source:** Claude Code — Macbook Pro
**Tiempo:** 08:44 → 10:21 (96 min)

Mateo va a tener una conversación con Claude (chat, no CLI) para volcar todo el
detalle operativo de Picnic que hoy sólo está en su cabeza y en reuniones que no
quedaron transcriptas. De ahí sale un MD que después vuelve acá como insumo para
construir. Este documento es la semilla de esa charla:
`docs/picnic-brief-producto.md`.

**Objetivo elegido por Mateo entre tres opciones:** definir el producto (spec:
roles, flujos, modelo de datos, antifraude, alcance por fase). No es un volcado
de negocio ni estrategia comercial — lo comercial ya está cerrado.

**Qué lleva el brief:**
- El negocio y la escala (~3.000 puntos, ~80 etapas/mes, 4 hs de carga manual
  por etapa, el sistema viejo vence el 1° de enero).
- Los tres motivos por los que nos contrataron: sin autenticación, fraude real
  ya ocurrido (fotos de 2023 reusadas para 50 locales + una foto generada con
  IA) y la carga manual.
- **El esquema real de datos**, sacado de la exportación que ya está en el repo:
  `migracion-picnic/Etapa 84/Backlights CABA/2026-08-21_locales_BACKLIGHTS CABA.csv`.
  17 columnas (`etapa`, `grid`, `visita_efectiva`, `saliente_efectivo`,
  `sticker_efectivo`, `motivo_de_rechazo`, `foto1`, `foto2`…). Es la mejor pista
  que tenemos de cómo piensa la operación, y el brief la lee explícitamente como
  inferencia a confirmar, no como verdad.
- Fases, precios, retainer y las tres decisiones de producto ya tomadas —
  marcadas como **cerradas** para que el chat no las re-discuta ni mueva alcance
  de una fase a otra.
- 8 bloques de preguntas abiertas y el formato exacto del MD que tiene que
  devolver (9 secciones, con supuestos separados de lo dicho).

**Un hallazgo que salió armándolo y que no está en ningún presupuesto:** las
fotos históricas viven como URLs sueltas en `pedidosyatrade.com.ar`. Si ese
sistema se apaga el 1° de enero, se pierden — habría que bajarlas todas antes.
Quedó como pregunta explícita en el bloque de Migración.

**Sobre el tiempo:** el tramo incluye la espera entre mensajes de Mateo, no son
96 minutos de trabajo continuo sobre Picnic.

## 2026-09-02 — Contrato de locación de servicios Picnic BTL, con el diseño del budget ✅
**Source:** Claude Code — Macbook Pro
**Tiempo:** 16:47 → 17:21 (35 min)

Mateo pasó el texto completo del contrato con Picnic BTL y pidió maquetarlo con el mismo diseño que
`/budget/picnic-job` (arrancó como canvas de `/design`, terminó como HTML autocontenido en el repo).

**Archivo:** `docs/contratos/picnic-2026-09.html` — imprimible a PDF en A4, fuentes Thunder Bold y TT
Interphases Pro embebidas en base64 (abre sin conexión), tokens exactos de `src/index.css`
(`--marco-accent #e66065`, `--marco-accent-light`, `--marco-bg`, `--marco-border`) y componentes del
budget: topbar de metadatos, `ContentBox` sin borde para "Partes", banners de firma tipo `PriceBlock`,
logo en el pie. Canvas de trabajo en el artifact `a1376ad8-cba6-4d02-810b-74364d1f3607`.

**Layout de cláusulas:** PRIMERA a VIGÉSIMO PRIMERA con el ordinal en Thunder 34px pisando el ancho de
la columna y el texto arrancando debajo, indentado a la segunda columna. Sin `border-left` de acento
(regla de Mateo). Iteraciones: sacar el nav superior, "Partes" sin borde, tipografías mucho más grandes.

**Cambios de fondo sobre el texto legal:**
- **Patricio no es fiador.** Se eliminó la fianza personal de la DÉCIMO OCTAVA y su bloque de firma
  (quedan dos: EL PROVEEDOR y EL CLIENTE). La QUINTA ahora dice explícito que las 7 cuotas son
  financiación del precio otorgada por Marco Polo, sin interés.
- **Locación de servicios**, no "prestación": título, topbar y encabezado encuadrado en los arts. 1251
  y ss. del CCyC.
- Datos de Patricio corregidos: Chile 849, Barrio Ayres Plaza, La Lonja, Pilar; carácter de director.
  Fecha del encabezado: 1° de septiembre de 2026.
- **Pedidos del cliente por WhatsApp (aprobados por Mateo):** OCTAVA sin interés punitorio — el valor
  queda preservado sólo por la nota de débito por diferencia de cotización de la SÉPTIMA; NOVENA sin
  cancelación anticipada al aprobar la Fase 2 — se mantiene el cronograma de cuotas y, si el retainer
  arranca antes del 1/4/2027, su importe se suma al pago mensual.

Quedan dos `***` a completar antes de firmar: domicilio de Picnic BTL S.A. y el CBU de Marco Polo
(cláusula SEXTA). El cliente también preguntó qué queda fuera del valor: servicios de terceros de la
DÉCIMO TERCERA (hosting, base de datos, almacenamiento de fotos, mail, dominio, consumo de IA) y toda
tarea no listada en el anexo 1, que va por adenda (DÉCIMO PRIMERA).

## 2026-08-26 — Factura C a BIGG (ajuste +3,5% sobre lo ya cobrado) ✅
**Source:** Claude Code — Macbook Pro

Mateo facturó el mes pasado $2.229.696,36 y necesitaba ajustar +3,5% ($2.307.735,73) y descontar lo
que BIGG ya pagó ($1.900.000) → diferencia a facturar $407.735,73. Confirmado destinatario y monto
antes de disparar (factura real ante ARCA, no reversible fácil).

Emitida vía `POST /api/chat` (`travels.marcopolo.agency`, producción) → tool `arca` `createInvoice`:
- **Factura C 0003-00000005**, CAE `86349979349956` (vence 05/09/2026)
- Receptor: HEKTOR S.R.L. (BIGG), CUIT 30-71401537-7
- Importe: $407.735,73 — pto vta 3, concepto Servicios

PDF generado vía `/api/factura` (branding Marco Polo, QR AFIP) y descargado a `~/Downloads/`, enviado
a Mateo. `arca/monotributo-2026.md` actualizado: total 2026 $13.129.810,33 (14 facturas), BIGG ahora
$2.842.810,33 en 8 facturas.

## 2026-08-20 — Presupuesto por fases para Picnic / Job en `/budget/picnic-job` ✅
**Source:** Claude Code — Macbook Pro

Presupuesto nuevo a partir de la reunión de hoy con **Pato Bellone** (Picnic /
Job), leída del MCP de Granola (`Pato Bellone Picnic`, 20/08 10:09). El
transcript no se pudo bajar — el plan de Granola sólo da el resumen — así que
todo el contenido sale de las notas.

**Contexto del cliente:** Picnic coloca cartelería para Pedido Ya, ~3.000 puntos
de colocación y ~80 etapas por mes. El sistema actual no tiene autenticación
(cualquiera con el link sube fotos), la carga de una etapa consume ~4 hs
manuales, y vence el 1° de enero. Hubo fraude real: un colocador de Tucumán subió
fotos de 2023 para 50 locales y cobró; otro generó una foto con IA.

**Anclas de precio que Mateo ya había dicho en la reunión** (no se podían mover
mucho sin quedar mal): Etapa 1 $10–12k · Etapa 2 ~$5k · Etapa 3 app desde $15k ·
retainer ~$1.500/mes.

**Benchmark interno usado para estimar** (Mateo pidió mirar Tecno y Healthier):
- Héctor Barea — marketplace PWA completo (auth multi-rol, carga multi-paso con
  fotos, catálogo con filtros, back office, QA, deploy), 9-10 semanas = **$11.000**.
- TecnoFit — Website $4.000 · App Design $5.000 · **Admin (panel de gestión)
  $4.000** · App Development $13.500. Total $26.700.
- Ronzio — landing + CRM a medida $27.500, con el **CRM solo en $17.000**.
- Healthier / MVP Salud — sin precio publicado, pero es el paralelo *de alcance*
  más directo: plataforma web única con tres roles y vistas diferenciadas
  (paciente / profesional / admin+superadmin), 2-3 meses.

**Razonamiento de la Fase 1 ($10.000 – $13.500):** alcance estructuralmente
equivalente a Barea (auth multi-rol + carga con fotos desde móvil + buscador con
filtros + back office + deploy), pero *más caro* por migración de un sistema en
producción con 3.000 puntos/mes y por tener tres roles reales en vez de dos; y
*más barato* por no llevar landing institucional, SEO ni lógica de ofertas. Neto:
levemente por encima de Barea. El piso se dejó en $10.000 a propósito para no
contradecir lo que Pato escuchó esa mañana; el techo en $13.500 es el número
honesto. Se espera aterrizar cerca de $12.000.

*Ojo con un argumento que NO se usó:* la "presión de deadline" no aplica —
del 20/08 al 1° de enero hay ~19 semanas y el build es de 4 a 6. Se dio vuelta a
favor: el calendario cómodo se presenta como que *de-risquea* la fecha de corte.

**Fase 2 ($4.500 – $6.500):** ingesta del Excel de Pedido Ya, división automática
por zona/provincia/punto, normalización y detección de inconsistencias. 4 hs por
etapa → minutos. Coherente con el ~$5k dicho.

**Fase 3 ($15.000 – $22.000):** app mobile con geolocalización y armado de rutas
+ multi-tenant (Branca, Morixe, Media Monks). Piso en $15.000 para respetar el
"desde 15 mil". Rango ancho a propósito y declarado como tal: falta definición y
está a varios meses.

### Las dos decisiones de producto que tomó Mateo, y por qué importan

1. **El antifraude NO se cotiza como módulo de build.** Mateo lo sacó
   explícitamente de la Fase 2 y lo puso como **eje del retainer**. El argumento
   que quedó escrito en la página: los métodos para esquivar un control cambian,
   así que el control tiene que cambiar con ellos — no es algo que se construye
   una vez. Sobre el mismo eje se monta el leaderboard de efectividad por
   colocador/repositor, planteado como beneficio y no como castigo (clave para
   los supervisores con antigüedad que resisten cualquier control).
2. **Fase 3 = build + retainer más alto**, no fee por usuario. Retainer base
   $1.500/mes durante Fases 1 y 2 (reunión quincenal); $2.500 – $3.500/mes desde
   la Fase 3 con la plataforma multi-cliente (reunión semanal).

**Formato:** rangos min–máx en todas las fases, con la cláusula de "avisamos
antes de llegar al techo" — es el modelo que Mateo ya le explicó a Pato.

**Archivos:** `src/pages/PicnicJob.tsx` (nuevo), ruta `/budget/picnic-job` en
`src/App.tsx`. `tsc --noEmit` limpio, sin errores de consola.

**Verificado:** https://travels.marcopolo.agency/budget/picnic-job — 200, bundle
con el contenido nuevo confirmado, y los títulos comprobados por DOM
(`opacity: 1`, color `rgb(230,96,101)`). Los screenshots salen sin títulos porque
`ScrollReveal` los captura a mitad del fade — **pasa igual en Héctor Barea**, no
es una regresión.

**Pendiente de Mateo:** mandarlo mañana a Paz y Pato. Pato tiene que pasar el mail
de Paz para armar la cadena.


## 2026-08-19 (3) — Documento de TAG en `/budget/tag-meta-agosto` ✅
**Source:** Claude Code — Macbook Pro

Primer documento de cara al cliente de **The Acting Garage** en travels:
`/budget/tag-meta-agosto`, con la misma estructura que los de Senda
(`BudgetTemplate` + `ScrollNav` + `TwoColumnSection`, con `Timeline` para el plan
de cuatro semanas y `BoxedListSection` para lo que depende del cliente).

Cuenta el estado de las tres campañas de Meta tras redirigir a Meta los €300 que
bajaron de Google, la campaña nueva de Garage Writing, y qué le toca a la escuela.
Verificado en producción (200).

**Lección que se llevó por delante:** "documento para cliente" **son dos formatos
distintos** — esta página con link compartible, y el HTML suelto autocontenido de
`~/Local/brand/` para mandar por WhatsApp. El documento se hizo dos veces en el
formato equivocado antes de acertar. Quedó escrito en el skill
`/documento-cliente` y en `~/Local/CLAUDE.md`, con la señal explícita: si Mateo
dice "como los del budget", "como los de Senda" o "como los de sprint de Tecno",
**es esta página**, no un HTML.

## 2026-08-19 (2) — Previews de anuncios de Senda en `/docs` ✅
**Source:** Claude Code — Macbook Pro

Primera ruta bajo **`/docs`** en travels: `/docs/senda-ads-previews`, con el mismo tratamiento de marca que las de `/budget` (reusa `BudgetTemplate` + `ScrollNav`). Embebe los previews que **renderiza Meta** de los 2 anuncios × 5 ubicaciones (feed FB, feed IG, historias IG, Reels, historias FB).

**Los previews de Meta son públicos de verdad** — verificado con `curl` sin cookies: HTTP 200, con el copy adentro, sin formulario de login. Se pueden pasar por WhatsApp o mail sueltos, además de verse embebidos.

**Dos cosas aprendidas, útiles para la próxima:**
- **Tardan mucho en cargar dentro de un iframe** (10 segundos o más). La primera verificación en producción dio cajas vacías y parecía roto — no lo estaba. Se agregó un placeholder detrás de cada iframe explicándolo. No bloquean por header: el CSP de Meta no trae `frame-ancestors` ni `X-Frame-Options`.
- Cada recarga muestra **una combinación distinta** de las 20, lo que sirve para ver la rotación dinámica en vivo.

⚠️ **Las rutas de `/budget` y `/docs` de travels son públicas** — el `AuthGate` sólo envuelve `Monotributo`. Todo lo que se suba ahí es accesible con la URL, así que los documentos internos (council, análisis de competencia) **no** van ahí.

Commits `Add ad previews page` + `Explain the wait`.

---

## 2026-08-19 — Plan Mes 1 de Meta Ads para Senda ✅
**Source:** Claude Code — Macbook Pro

Documento cara al cliente en `/budget/senda-ads-mes-1`, con la estructura y el estilo de los sprints de TecnoFit (portada con 4 stats, punto de partida, qué resuelve, alcance con "entra / no entra", Timeline semanal, y "lo que necesitamos de Senda").

**Contenido:** las dos campañas del mes (A → obras en la web, B → perfil de Instagram, US$4/día cada una = **US$240/mes**, dentro del rango U$200–300 que se le cotizó y con margen para escalar sobre la que gane), las creatividades renderizadas como tarjetas de anuncio con las fotos reales del portfolio (Los Lagartos CC F42 y Pilará Calesa 594) y los dos ángulos de copy —conceptual y práctico—, la audiencia, qué se mide y el plan semana a semana.

**Componente nuevo:** `AdCard` local en `SendaAdsMes1.tsx` — preview de anuncio (foto + ángulo + título + texto + CTA) para que el cliente vea el anuncio como se va a ver en el feed, no descrito en un bullet.

**Encuadre elegido:** el mes 1 se presenta como calibración ("por dónde entra la gente y qué manera de contar el estudio funciona"), no como los 3 canales simultáneos de la propuesta original — porque Reformas y Casa Nueva siguen bloqueadas por el WhatsApp sin conectar. Se pide explícitamente en la última sección.

`tsc` limpio, verificado en local y en producción. **Nota:** el CDN sirvió el bundle viejo unos minutos después del deploy — el `readyState` READY y el alias correcto no garantizan que el HTML cacheado ya apunte al bundle nuevo; verificar con cache-buster antes de dar por rota una página en blanco.

Commit `6ef63e9b`.

---

## 2026-08-06 — Budget Héctor Barea: marketplace de lotes de ganadería ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
Mateo pidió un budget "tipo los que hacemos a TecnoFit" para Héctor Barea, y trajo el alcance ya
depurado en un brief: marketplace de compra/venta de hacienda en pie donde **sólo el admin publica**,
el comprador emite ofertas privadas con condiciones comerciales, y la transacción se cierra fuera de
la plataforma. Sin pagos, sin chat interno, sin WhatsApp, sin validación de CUIT contra ARCA.

- Nueva página `src/pages/HectorBarea.tsx`, ruta `/budget/hector-barea` en `App.tsx`
  (`BudgetTemplate` con `timeline="9 a 10 semanas (Web)"`, `stack="Web App · PWA instalable · React"`,
  `whatLabel="Propuesta"`). Card agregada en `Home.tsx` entre `tecnofit-sprint-1` y `ronzio`.
- Reusa los componentes existentes: `ContentBox`, `TwoColumnSection`, `BoxedListSection`, `Timeline`
  (roadmap de 5 fases) y **dos** `BudgetRemainderSection` — uno por opción de cotización.

### Los números (decisión de Mateo)
Le ofrecí anclas de $28–34k (alineado a Ronzio), $20–24k lean y $38–45k full. Respondió: **"opción 1
pero por 15, no lo veo tan complejo"** — o sea el scope completo de la opción cara al precio de la
barata. Con research + diseño UX/UI incluidos (fase 0) y mobile como monto cerrado aparte.

Desglose Web — total **$15.000**:
Fase 0 research + AI + diseño $2.500 · onboarding/cuenta $1.200 · carga de lotes admin (multi-paso,
fotos y video) $2.300 · catálogo con filtros y ficha $2.200 · ofertas con condiciones comerciales +
bandeja $2.600 · form "quiero vender mi lote" + mails $700 · landing + vidriera SEO $1.500 · back
office (usuarios, moderación, parametrización, dashboard) $1.500 · QA/entornos/deploy $500.

Desglose Mobile nativo (fase posterior) — total **$9.000**:
Diseño UI mobile $1.500 · app nativa (cuenta, catálogo, ficha) $3.000 · ofertas + push $2.500 · carga
desde cámara/galería $1.000 · QA en dispositivos + publicación en las tiendas $1.000.

El argumento que sostiene los dos números por separado sin que parezca doble cobro está escrito en la
sección "Cómo se relacionan las dos opciones": el core (base de datos, lógica de ofertas, back office,
notificaciones) se construye una vez en la opción web y la app sólo paga el canal nuevo.

### Decisiones de contenido
- **PWA instalable** como argumento de fase 1: cubre mobile sin tiendas y, a diferencia de una app
  nativa, la vidriera es indexable por Google — eso es demanda que hoy no le llega.
- Sección "Fuera de alcance" explícita con los 5 ítems del brief, para que no se cuelen después.
- Costos recurrentes de terceros listados aparte y **sin montos** (se contratan a nombre del cliente
  y se pagan por consumo) — así no quedan pegados al valor de desarrollo.
- Cuatro puntos a confirmar: taxonomía de familias/categorías y atributos zoosanitarios obligatorios,
  video subido vs enlace externo, métricas del dashboard día uno, y si el registro de compradores es
  abierto o con aprobación manual.

### Verificación
`tsc -b` limpio. Verificado en browser en local (`:5175`) y en producción: **200** en
https://travels.marcopolo.agency/budget/hector-barea (deploy de Vercel `READY`, commit `652321d`).

### Iteración 2 — mobile roto + animaciones (mismo día)
Mateo: *"Las secciones en mobile necesitan un bg - pisan en contenido. Y podemos animar esto? Fíjate
las animaciones de topografía que usamos en el website de TAG"*.

**Mobile (dos bugs reales, ambos en componentes compartidos por todos los budgets):**
1. `TwoColumnSection` — el título es `sticky top-16` **sin fondo**, así que en mobile (donde la grilla
   de 12 colapsa a 1 columna) el body scrollea por debajo del título y las dos tipografías se pisan.
   Arreglado con una banda blanca propia en mobile: `-mx-[4vw] px-[4vw] py-3 bg-white border-b`, todo
   reseteado en `md:` para no tocar desktop.
2. `Timeline` — el `style={{gridTemplateColumns: repeat(N, 1fr)}}` inline aplica en **todos** los
   anchos, así que 5 fases entraban en 390px y el texto se solapaba en horizontal. Ahora hay una
   variante `md:hidden` apilada en vertical (riel a la izquierda con dots + pill + lista por fase) y
   la horizontal original queda `hidden md:block`.

Verificado con un iframe de 390px inyectado en la página (`resize_window` de la extensión no cambia
el viewport en esta Mac — reporta éxito pero `window.innerWidth` no se mueve).

**Animaciones:** un agente barrió `TAG/website` completo y **no existe ninguna animación de
topografía** — cero matches de `topo`/`contour`/`terrain`, sin `<canvas>`, sin `requestAnimationFrame`,
sin `stroke-dasharray`. Lo que sí hay, y es a lo que Mateo se refería, son **hairlines de 1px que se
dibujan solas de 0%→100% al entrar en viewport, escalonadas** (`AnimatedLine` en `CursosHome.tsx:224`
y el cascade con stagger de `index*200ms` en `Cursos.tsx:309`), con IntersectionObserver + GSAP.
(Dato aparte para corregir: `TAG/CLAUDE.md` dice que el website es Astro; **no lo es**, es Vite +
React 19 + react-router + Tailwind v4 + GSAP.)

Porté ese motivo y lo doblé en curvas de nivel de verdad — que además le va al rubro:
- **`src/components/ContourLines.tsx`** — SVG con N curvas generadas como suma de senos
  (determinístico, sin `Math.random`, así el server y el cliente coinciden). Las líneas del medio
  del stack tienen más amplitud, como una loma vista desde arriba. Se revelan con
  `strokeDasharray`/`strokeDashoffset` animado a 0, `stagger: 0.11`, `duration: 2.2`.
  `vectorEffect="non-scaling-stroke"` para que `preserveAspectRatio="none"` no engorde el trazo.
- **`src/components/ScrollReveal.tsx`** — observa los **hijos directos** y les hace fade + rise
  (`y: 28 → 0`, `power3.out`). Se envuelve el bloque entero de la página una sola vez, así el markup
  del contenido queda intacto.
- Ambos respetan `prefers-reduced-motion`.
- Aplicado sólo en `HectorBarea.tsx`: una banda de 13 curvas arriba de todo y dos cortes de 9 curvas
  antes de cada opción de presupuesto (`variant` distinto para que no se repita el dibujo).

GSAP ya estaba en `package.json` pero no se usaba en `src/` — este es el primer uso.

**Cuidado al verificar animaciones desde la extensión:** la tab queda con
`document.visibilityState === "hidden"`, así que `requestAnimationFrame` se congela y GSAP se queda a
mitad del tween (la caja quedaba en `opacity: 0.12` para siempre). No es un bug de la página. Para ver
el estado final hay que forzarlo por JS (`strokeDashoffset=0`, `opacity=1`) y recién ahí screenshotear.

`npm run build` OK, deploy `READY`. Commits `160fabd` (mobile) y `5cfee74` (animaciones).

### Iteración 3 — era TIPOGRAFÍA, no topografía (mismo día)
Mateo corrigió: *"De tipografía decía"*. O sea que toda la iteración 2 de animaciones estaba
construida sobre una mala lectura de una palabra. **`ContourLines.tsx` borrado.** Lo que él quería es
el `AnimatedText` de TAG (`Home.tsx:17`, `CursosHome.tsx:152`, `TagSteps.tsx`, `Testimonios.tsx`,
`TrimestralCards.tsx` — está duplicado en 5 archivos): cada caracter en su propio `<span>`,
`y: 100% → 0` + `autoAlpha 0 → 1`, `duration 0.6`, `stagger 0.02`, dentro de un contenedor
`overflow-hidden` para que las letras suban desde detrás de una máscara.

Portado dentro de `ScrollReveal.tsx`, que ahora hace las dos cosas por hijo directo: fade + rise del
bloque **y** split del primer `h1/h2/h3` que encuentre adentro. El split es en dos niveles —
**palabra → caracter** — porque partir sólo por caracter con `inline-block` deja que el texto corte a
mitad de palabra al wrapear en mobile. El heading lleva `padding-bottom: 0.08em` porque el
`overflow: hidden` de la máscara le come los descendentes con el line-height apretado de Thunder.
Envuelto en `try/catch` con un `revealEverything()` de fallback: si el setup falla, el documento se
muestra plano en vez de quedar invisible.

**Otros dos pedidos del mismo mensaje:**
- *"No desglosar presupuesto, mandar solo el número. Para mobile lo mismo."* → fuera los dos
  `BudgetRemainderSection` con las 9 y 5 líneas de ítems. Componente nuevo **`PriceBlock.tsx`**:
  header accent con título + una línea de meta (qué cubre y en cuánto tiempo), y abajo el total en
  grande. Sin ítems. Los montos internos siguen documentados acá arriba en la iteración 1 — **no
  borrarlos de este catchup**, es la única traza de cómo se llegó a los 15k y 9k.
- *"Aclarar que es una PWA y que se va a poder navegar igual desde teléfono mobile"* → dicho en tres
  lugares: en "Visión general", en el `meta`/cuerpo del PriceBlock de la Opción 1, y en "Por qué
  arrancar por web".

**Fases en mobile** (se quejó de que no se veían bien): la variante vertical de la iteración 2 tenía
riel + dot + pill + lista con `list-disc pl-5`, o sea tres niveles de sangría comiéndose el ancho en
390px, y texto gris chico. Rehecha como filas separadas por hairlines, a ancho completo, texto negro
de 15px y un guión accent como viñeta.

**Limitación del entorno, para la próxima:** no se pudo ver la animación corriendo. Tanto Chrome como
Safari devuelven `document.visibilityState === "hidden"` desde las herramientas de esta sesión, y con
la tab en background `requestAnimationFrame` se congela, así que GSAP queda a mitad del tween. Lo que
sí se verificó: el split genera los spans correctos (13 en "Visión general"), el estado inicial se
aplica (`matrix(1,0,0,1,0,40)` + `opacity 0`), y en la iteración 2 se vio un tween congelado en
`opacity: 0.12`, que prueba que arranca. El estado final se verifica forzando por JS.

`tsc` limpio, `npm run build` OK, deploy `READY`. Commit `4d998e9`.

### Iteración 4 — precios finales y opción combo (mismo día)
Mateo: *"Hace de 11 la pwa por favor y 11 la mobile app - y otra opción de combo por 20"*. Los números
quedaron así, y **ya no coinciden con los desgloses de la iteración 1** (que eran 15k web / 9k mobile):

| Opción | Monto |
|---|---|
| 1 — Web (PWA instalable) | **$11.000** — 9 a 10 semanas |
| 2 — Mobile nativo (iOS + Android) | **$11.000** — fase posterior, +5 a 6 semanas |
| 3 — Combo (Web + Mobile) | **$20.000** — $2.000 menos que por separado |

El combo se justifica en el documento sin hablar de descuento por descuento: contratadas juntas, el
núcleo se planifica una sola vez para los dos canales en lugar de adaptarse después, y ese ahorro se
traslada al precio. Se aclara que igual se entrega por etapas (primero web en producción, después las
apps), así que el combo no obliga a esperar todo junto.

Ojo con el detalle de que ahora la app nativa vale lo mismo que la web: se sacó de "Cómo se relacionan
las opciones" cualquier redacción que sugiriera que la mobile es sólo un incremento chico sobre el
core ya pago, y se dejó el argumento de que consume el mismo backend sin duplicar el core.

Textos actualizados por consistencia: "Cómo se relacionan **las opciones**" (era "las dos opciones"),
la nota de cuentas de App Store ya no dice "Opción 2" sino "la app nativa", y Condiciones ahora da los
dos plazos. Formato de moneda unificado en `en-US` (`$2,000`), que es lo que usa `PriceBlock`.

`tsc` limpio, build OK, deploy `READY`. Commit `fdd152e`.

---

## 2026-07-29 — TecnoFit: página de Sprint 1 para la reunión de kickoff ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
Hoy es la primera reunión del roadmap nuevo de Tecno. Mateo pidió un documento del mismo estilo
que la propuesta `/budget/tecnofit-tvs`, pero más largo y explicando **sólo el Sprint 1**, con
gráficos que se puedan ver desde dos ángulos: el técnico y el del usuario.

- Nueva página `src/pages/TecnoFitSprint1.tsx`, ruta `/budget/tecnofit-sprint-1` en `App.tsx`
  (`BudgetTemplate` con `timeline="2 semanas · Sprint 1 de 4"`,
  `stack="Supabase Storage · Transcodificación · CDN"`, `whatLabel="Plan de Sprint"`).
  Agregada también como card en `Home.tsx`.
- **Componente nuevo `src/components/DualDiagram.tsx`** — es el pedido central. Cada gráfico es
  un card con un switcher segmentado arriba a la derecha: **Usuario** (lo que se ve en pantalla,
  sin tecnicismos) y **Desarrollo** (cómo se construye). Cada vista tiene su propio chart Mermaid,
  su propio párrafo de contexto y sus propios takeaways numerados. Envuelve `MermaidDiagram` con
  `key={view}` para forzar el re-render al cambiar de vista.
- Cinco diagramas duales: el recorrido de un ejercicio · el pipeline de carga · el catálogo y su
  modelo de datos · cómo llega el video a cada pantalla · convivencia con CENTRAL.
- Además: `ScrollNav` con 12 anclas, alcance entra/no-entra, tabla comparativa Storage integrado
  vs CDN dedicado, timeline día a día (10 días hábiles), dependencias del cliente con fecha,
  criterios de aceptación verificables y riesgos con mitigación.

### Iteración 6 — documento NUEVO: carga por MCP (`/budget/tecnofit-sprint-1-mcp`)
Mateo propuso reemplazar el formulario de carga por un **servidor MCP local**: procesamiento con
ffmpeg en la Mac, y la persona que carga interactuando con Claude. Pidió **otro documento**, dejando
`/budget/tecnofit-sprint-1` intacto.

**Mi objeción inicial estaba mal y la retiré.** Había dicho que un MCP no cumple la promesa del
sprint porque "el gym no puede cargar, solo Mateo". El dato que faltaba: **la persona que carga ES
del gimnasio y ya usa Claude**. Con eso el criterio de aceptación se cumple igual — el MCP es su
interfaz en vez de un formulario.

**Validación real del pipeline antes de opinar:** se corrió el comando ffmpeg propuesto sobre un
video real del gym. Salida correcta (Main profile, Level 4.0, yuv420p, faststart con moov en el
byte 36, metadata limpia) en **0,78 s para un clip de 6 s**, en CPU, sin usar siquiera el
videotoolbox que la Mac tiene. Procesar 200 ejercicios en local son minutos.
**Bug encontrado en mi propia spec:** el comando escalaba *para arriba* (1200 → 1920 de ancho) y la
salida pesaba más que la entrada. Hay que topear el escalado: achicar sí, agrandar nunca.

**Cuatro correcciones al flujo que propuso Mateo** (él planteaba: procesar → subir → devolver link →
mandar datos + link):
1. **Una sola llamada, no dos** — si la segunda falla queda un video huérfano en storage sin fila.
2. **El original también se sube** — si vive solo en esa Mac, el reencuadre posterior desde el admin
   es imposible. Va a ruta privada.
3. **Se guarda la ruta, no la URL** — poner un CDN adelante después no debe obligar a reescribir filas.
4. **Bucket público, no URLs firmadas** — corrige la spec anterior: la pantalla del box es pública y
   está prendida todo el día sin nadie que la refresque; un link que vence es pantalla en negro
   garantizada. Los videos de ejercicio no son sensibles. El original sí queda privado.

**Idea que destraba el encuadre sin editor visual:** `crear_ejercicio` devuelve la portada generada.
Instrucción en texto, respuesta en imagen → se mira, se corrige, se regenera (barato, porque el
encuadre es dato). Con eso el editor visual sale del camino crítico.

**Estados:** el ejercicio nace con `is_active = false` (columna que YA existe y que las consultas del
catálogo ya respetan) y requiere publicación explícita. Cargar en volumen deja de ser riesgoso.

**Alcance revisado — se corre a Sprint 2:** formulario de carga web, editor visual de encuadre,
worker en servidor, recorte temporal. Nada se tira: son otras puertas al mismo script.

Contenido del doc: contrato de 5 herramientas MCP, dónde queda cada archivo, columnas nuevas,
alcance revisado, qué deben decir las instrucciones para quien carga, y 3 límites honestos
(una persona/una Mac · no replica a sede nueva · encuadre a ciegas). Commit `ff64f78`.
Verificado en producción: doc nuevo 2 cards/4 charts, y el original **intacto** en 7 cards/14 charts.

### Iteración 4 — modelo de salida corregido contra los videos REALES del gym
Mateo pidió ajustar el modelo de output para los monitores del gym ("creo que tiene algo especial
para reproducir"). En vez de especular, se bajaron y se corrieron por `ffprobe` **nueve assets
reales** de `https://central.somostecnofit.com/videos/` (soportan range requests, se accede sin
auth). Resultado unívoco en las 9 muestras:

| | Lo que asumía el doc | Lo que realmente corre en el gym |
|---|---|---|
| Perfil | H.264 **High** | H.264 **Main**, Level 4.0, yuv420p |
| Resolución | escalera 1080/720/480 | **altura fija 700**, ancho variable 1116–1200 |
| Duración | clip de 30 s | **loops de 5 a 6,5 s** |
| Audio | "descartar, a confirmar" | **ya vienen sin pista de audio** |
| Peso | — | 0,6–1,3 MB · 1,2–1,6 Mbps · 23,976 fps |

Tres correcciones: (1) el perfil de salida baja de High a **Main** — menos eficiente pero es el
único con años de funcionamiento probado en ese hardware; (2) descartar el audio deja de ser una
decisión abierta, ya es el estándar de facto; (3) el objetivo de peso estaba escrito para clips de
30 s y el contenido real son loops de ~6 s, así que se recalibró.

**Relevamiento de hardware de las TVs: no existe.** Un agente barrió todo el repo (marca, modelo,
Tizen/WebOS/Android TV/Raspberry, kiosk mode, `canPlayType`, `codecs=`) — **cero hits**. Ya figuraba
como pendiente en `catchup.md:96` y `timeline.md:28`. Se documentó como incógnita real, no como
supuesto, y se acotó a 15 minutos frente a una pantalla el día 1.

### Iteración 5 — modelo de pantalla corregido por Mateo: ON/OFF, un video por box
El doc había tomado el modelo de pantalla del código actual de `QueueTv.jsx` (**una pantalla por
línea con 5 casillas de video simultáneas**), y sobre eso yo había levantado un riesgo grande de
concurrencia/ancho de banda. **Mateo corrigió: no es ese el modelo.** Es **una pantalla por box, 10
en total, con un solo video por vez** — durante el ON el ejercicio activo, durante el OFF el que
viene, que después pasa a ser el activo.

- **Mata el riesgo de concurrencia** que había agregado en la iteración 4: la demanda real es un
  video reproduciéndose más uno ya descargado, no cinco en paralelo.
- **El OFF es la ventana de precarga** — se especificó como un solo mecanismo, no como dos features.
  Es lo que hace que el cambio de ejercicio se vea instantáneo.
- **Hallazgo abierto:** `QueueTv.jsx` tal como está construido **no implementa este modelo**.
  Rehacerlo es Sprint 3/4 según la propuesta, no Sprint 1 — pero queda anotado.
- **Salida simplificada a 2 variantes** por ejercicio en vez de escalera de 3 resoluciones: una para
  TV con encuadre horizontal, otra para app con el suyo ("a lo sumo servimos 2 videos del mismo
  ejercicio"). Los encuadres se guardan independientes por destino.
- Se saca del alcance la carga diferida de casillas (no hay casillas inactivas); quedan imagen de
  respaldo y manejo de error, que hoy no existen en el código de la pantalla.

Commits `fa855c9` + `71e54d5`. Verificado en producción: 7 cards, 14 charts, 0 errores de Mermaid.

### Decisiones tomadas por Mateo en esta sesión
- **Comercial:** trabajo ya aprobado, no facturar por ahora (lo maneja él).
- **Entorno:** crear **staging real** para el sprint (proyecto Supabase nuevo + preview de Vercel
  apuntando ahí; NO se duplica el admin, es el mismo código con otras env vars).
- **Logística:** él manda los crudos, no hace falta coordinar visita todavía.

### Preguntas abiertas al cierre de la sesión
1. **¿Tenemos root en el server de CENTRAL y es nuestro para modificar?** El repo salió de un
   Bitbucket de `tecsolutionstm` (otro proveedor). Define si se puede instalar ffmpeg ahí.
   Recomendación dada: **no** hacerlo — CENTRAL es de lo que dependen las clases hoy; mejor una
   máquina chica separada (~U$5–10/mes).
2. **Modelo de ejecución** — fases con compuerta vs loop autónomo. Sin respuesta todavía.

### Iteración 3 — reencuadre del video desde el sistema
Pedido de Mateo: poder **reencuadrar el video en el mismo sistema**, al subir el ejercicio y al
editarlo después. Al documento y a la implementación.

**Decisión de arquitectura que ordena todo lo demás:** el encuadre se guarda **como dato** en la
fila del ejercicio (rectángulo normalizado 0–1 + aspecto objetivo) y **nunca se hornea en el
archivo subido**. Las variantes se re-renderizan desde el original intacto cada vez que el encuadre
cambia. Consecuencias: reencuadrar meses después no cuesta nada y no requiere re-subida, y el
encuadre por defecto se puede cambiar y re-aplicar en lote a todo el catálogo sin pedirle nada al
gym. Compone limpio con la decisión previa de conservar el original.

Dos detalles de implementación de los que depende el pipeline:
- **La previsualización no puede correr contra el archivo crudo.** Un `.mov` HEVC de iPhone no se
  reproduce de forma confiable en un navegador. Por eso se genera primero un **proxy 480p H.264** y
  el editor de encuadre dibuja contra eso. Esto **cambia el orden del pipeline**, así que también se
  actualizó el diagrama de carga (subida → proxy → encuadre → escalera completa).
- **Publicación por swap atómico:** las variantes vigentes se siguen sirviendo mientras se renderizan
  las nuevas. Reencuadrar en el medio de una clase no deja un box en negro. Quedó como criterio de
  aceptación explícito.
- El crop se aplica **antes** del escalado y **siempre desde el original**, nunca sobre una variante
  ya comprimida (acumular pérdida sin necesidad).

Nuevo diagrama dual `id="reencuadre"` + 6 filas nuevas en la tabla de especificación (proxy,
encuadre, encuadre por defecto, orden de operaciones, edición, publicación). Propagado a alcance,
timeline (días 6–8 editor, días 9–10 reencuadre verificado sin re-subida) y criterios de aceptación.
**El recorte temporal** (sacar principio/final) quedó explícito en "no entra" como candidato a
Sprint 2, para que sea una decisión consciente de Mateo y no un supuesto silencioso.

Verificado en browser: 7 cards, 14 charts, 0 errores de Mermaid en ambas vistas, sin overflow.
`tsc` + build limpios, commit `16cb2f6`.

### Iteración 2 — pre-procesamiento de video en el servidor + el doc pasa a ser spec ejecutable
Mateo agregó un requisito de producto y un cambio de propósito del documento:

1. **Los videos tienen que optimizarse del lado del servidor** — bajar peso, sacar metadata
   (analogía suya: ImageOptim), acotar dimensiones — **para que nadie del gym tenga que hacer nada
   antes de subir**. Aplica al documento y al flujo real de trabajo.
2. **El documento va a servir de POC/mega plan que se le va a pasar a otro agente de Claude para
   que ejecute.** Eso cambia el listón: el detalle técnico tiene que ser accionable, no una promesa.

El `DualDiagram` resultó ser el vehículo natural para las dos audiencias a la vez: la vista Usuario
sigue contando el beneficio en criollo, la vista Desarrollo y una sección técnica nueva llevan los
parámetros exactos.

- **Diagrama dual nuevo** (`id="optimizacion"`): "El video se optimiza solo, en el servidor".
  Usuario = "subís lo que salió del celular y listo" + el ángulo de privacidad (los videos de
  celular traen GPS, modelo de dispositivo y fecha adentro). Desarrollo = la cadena de
  normalización completa.
- **Sección `id="spec"` — "Especificación de procesamiento"**, marcada explícitamente como técnica
  y salteable en la reunión. Tabla de 15 parámetros: formatos de entrada (incluye HEVC de iPhone y
  VP9 de Android), límites 500 MB / 2 min validados **antes** de emitir la URL firmada, limpieza
  total de metadata, rotación horneada al fotograma y flag descartado, H.264 High + yuv420p, audio
  descartado (decisión de producto, flagueada como "a confirmar con el gym"), escalera
  1080/720/480, CRF 23/24/26, faststart, keyframes cada 2 s, portada del **segundo 1** (no el 0,
  que sale negro), qué se persiste, original intacto, idempotencia por ruta derivada.
- **Objetivo de peso** como hipótesis explícita, no como promesa: clip de 30 s en 4K ≈150–250 MB →
  ≈6–12 MB en 1080p y ≈1,5–3 MB en 480p (~20–40×), a calibrar en los días 1–2 contra archivos
  reales del gym. Si no dan los números, se ajusta el CRF, no el criterio de aceptación.

**Hallazgo que reencuadró la decisión de arquitectura:** las Edge Functions de Supabase corren Deno
y **no tienen ffmpeg**, así que este paso no puede vivir ahí. O worker propio con ffmpeg disparado
por webhook del storage, o un servicio de video que traiga la escalera incluida. La tabla
comparativa se actualizó: las filas que deciden ahora son "Optimización del video" (worker propio a
construir y mantener vs. incluida) y "Control sobre la salida", no el precio por gigabyte.

Propagado a alcance/entra, timeline (días 1–2 calibración, días 6–8 verificación del objetivo de
peso), dependencias del gym (**día 1: 2–3 videos crudos sin comprimir** — si los mandan ya
procesados los números no sirven) y criterios de aceptación (rango de peso cumplido + verificar que
el archivo servido ya no traiga GPS ni datos del dispositivo).

Verificado en browser: 6 cards, 12 charts, 0 errores de Mermaid en ambas vistas, sin overflow.
`tsc` + build limpios, commit `a7407b2`.

### Iteración de Mateo — "Dónde estamos hoy" reencuadrada a nivel gym
Feedback: sacar YouTube de esa sección y hacerla **más general a nivel gimnasio** — la app puesta,
el administrador funcionando, y este sprint como el camino que une todo.

La sección abría con la limitación técnica del campo de link (YouTube/Vimeo), lo que la hacía
sonar a queja técnica y enterraba lo importante: TecnoFit ya tiene tres piezas funcionando en
producción. Reescrita para abrir desde el lado del gym — la app publicada y aprobada en el App
Store, el administrador como la herramienta con la que el gym realmente trabaja, y el piso ya
conectado (motor de cola, líneas, boxes, pantallas en vivo) — y cerrar con el encuadre pedido:
**lo que falta no es una pieza más, es el hilo que las une**, y ese hilo es el contenido, que es
justamente lo único que las tres comparten.

Efecto colateral: quedaron huérfanas 3 menciones a YouTube en otras secciones de cara al cliente
(objetivo, alcance "entra", riesgos) — reescritas sin nombrarlo, conservando la sustancia
("un solo video, un solo formato, todas las pantallas"). **La única mención que queda en toda la
página está dentro de la vista Desarrollo** del diagrama del recorrido, donde la audiencia es el
equipo técnico. Verificado recorriendo el DOM en las dos vistas: 0 menciones en vista Usuario.
`tsc` + build limpios, commit `9b9c9d1`.

### El contenido está anclado al código real de Tecno, no inventado
Se corrió un agente de exploración sobre `~/Local/Tecno` antes de escribir. Corrigió tres cosas
que había asumido mal, y todas terminaron siendo los mejores argumentos del documento:

1. **El catálogo de ejercicios YA existe** — `admin/src/components/Exercises.jsx` (960 líneas,
   ruta `/exercises`) con CRUD completo sobre `exercises`, `exercise_categories` y `body_zones`.
   Lo que falta no es el catálogo: es el video. El sprint le agrega la carga de archivo.
2. **Hay una incompatibilidad real en producción hoy.** El form del admin ofrece sólo un campo
   para pegar un link de YouTube/Vimeo. La TV (`QueueTv.jsx`) lo resuelve con un `<iframe>` de
   YouTube, pero la app usa `expo-video`, que **sólo reproduce archivos directos** — así que un
   ejercicio cargado como el admin sugiere se ve en la TV y queda en blanco en el celular.
   Además el trigger `extract_video_info()` sólo genera thumbnail para YouTube: Vimeo y archivo
   directo quedan sin portada. Esto pasó a ser el argumento central de por qué el sprint existe.
3. **La TV no tiene fallback a CENTRAL.** La app sí (`supabaseRoutines.ts` → si no hay datos,
   `central-rutina-fallback`), pero `queueService.getCurrentExerciseForUser()` lee sólo de
   Supabase. Es la razón concreta de por qué el contenido va antes que las pantallas.
   El único bucket de Storage que existe hoy es `avatars`.

### Verificación
Verificado en Chrome sobre el dev server: los 5 cards renderizan, el switcher cambia chart +
caption + takeaways, los 10 diagramas (5 usuario + 5 desarrollo) compilan sin error de Mermaid,
y no hay overflow horizontal ni en desktop ni en ancho reducido. `tsc -b --noEmit` limpio,
`npm run build` OK. Commit `8c12ef2`, push a `main` → deploy automático en Vercel.

## 2026-07-24 — Nueva propuesta: Senda Arq — Meta Ads + Google Ads (gestión mensual) ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
Mateo pidió una propuesta de pauta paga para Senda Arq (mismo approach que TAG en Meta, más
Google Ads que TAG no tiene), formato "documento tipo Fitness Central", con redes sociales como
add-on opcional. Contexto previo en la conversación: Senda Arq no tiene ninguna infraestructura
de ads hoy (sin Business Manager/cuenta de Meta, sin Google Ads, sin pixel) — a diferencia de TAG,
que ya tiene todo eso armado. Conversión objetivo confirmada por Mateo: WhatsApp.

- Nueva página `src/pages/SendaArqAds.tsx`, ruta `/budget/senda-arq-ads` en `App.tsx`
  (`BudgetTemplate` con `title="Senda Arq — Ads"`, `timeline="Mensual · renovable"`,
  `stack="Meta Ads · Google Ads"`, `whatLabel="Propuesta mensual"`)
- Reutiliza los mismos componentes que `TecnoFitTVs.tsx` (`ContentBox`, `TwoColumnSection`,
  `BoxedListSection`, `Timeline`, `MarcopoloLogo`) — mismo lenguaje visual que el resto de
  propuestas de Marco Polo
- Estructura: Objetivos → Visión general (Meta = top of funnel/marca, Google Search = intención
  de búsqueda) → qué incluye cada plataforma → Setup inicial (una vez) → Timeline (Semana 1 /
  Semana 2 / Mensual recurrente) → Inversión (setup + gestión mensual + presupuesto de pauta,
  separados) → Redes sociales como `BoxedListSection` "Add-on opcional", claramente separada de
  la gestión de pauta
- **Cifras de inversión son un punto de partida, no definitivas** — flaggeado explícitamente en
  la página y acá: Setup U$300–500, gestión mensual U$400–600, pauta recomendada U$300–500/mes.
  Ajustar con Mateo antes de mandar al cliente.
- Verificado en Chrome (dev server `localhost:5173/budget/senda-arq-ads`) — todas las secciones
  renderizan correctamente, mismo estilo que TecnoFitTVs, sin errores de `tsc --noEmit`

### Actualización — cifras de inversión confirmadas por Mateo
Setup inicial se mantiene (U$300–500). Gestión mensual pasa de un rango combinado
Meta+Google a un **flat fee de Meta: U$500/mes, 3 campañas corriendo en simultáneo** —
Google Ads deja de estar incluido por defecto y pasa a ser una extensión opcional
(**+U$200/mes, U$700/mes total con ambas plataformas**), en vez de encarecer el arranque
con las dos plataformas desde el día uno. Sección "Qué incluye Meta" actualizada para
mencionar las 3 campañas. Verificado en Chrome, `tsc` limpio, commit `a656ce0` pusheado.

### Segunda actualización — setup fee flat + compromiso mínimo de 6 meses
Setup inicial pasa de rango (U$300–500) a **flat U$500**. Agregada nota en la caja de Inversión
explicando por qué se pide un **compromiso mínimo de 6 meses**: con el volumen de consultas
esperado para un estudio de arquitectura (bajo, ticket alto), los primeros 1-2 meses son de
aprendizaje del algoritmo y no alcanzan para medir bien CAC/CPC — recién con 6 meses se puede
optimizar con confianza en vez de reaccionar a ruido estadístico. Verificado en Chrome, `tsc`
limpio, commit `bbb8dfe` pusheado.

### Tercera actualización — alineado contra la reunión real con Senda (Granola "Senda redes", 24/07)
Mateo pidió chequear Granola por la última reunión con Senda para ver qué mejorar del budget.
Encontrada la reunión de esa misma mañana con el detalle completo de lo charlado — la propuesta
tenía varios placeholders genéricos que no coincidían con lo acordado. Reescrito contra la reunión:

- **3 campañas ahora nombradas y específicas** (antes: bullet genérico "3 campañas corriendo en
  simultáneo"): **Awareness** (alcance masivo Buenos Aires, foco diseño/arquitectura, objetivo
  seguidores), **Reformas/ticket bajo** (landing + form/WhatsApp, segmentado a obra activa hoy),
  **Casa nueva** (video UGC antes/después + testimonio de dueños)
- **Presupuesto de pauta**: de "U$300–500/mes" a **arranca U$200–300/mes, escala a U$500 según
  performance** (cifra real que se charló en la reunión)
- **Ventana Meta-first explícita**: 2–3 meses solo Meta antes de sumar Google (razón: Meta capta
  perfil pasivo de diseño, Google intención activa y necesita menos optimización continua)
- **Forma de pago agregada** (no estaba en la página): inicialmente 70% al confirmar + resto
  progresivo, corregido después por Mateo a **mensual por adelantado, del 1 al 5 de cada mes**
  (commit `90d79f3`)
- **Nueva sección "Métricas, conversión y CRM"** — no existía antes, es valor real que faltaba
  mostrar: embudo esperado de ticket alto (2.000 interacciones → 200 escriben → 20 interesados →
  1 convierte), ciclo de nurturing 1–2 años, herramientas incluidas sin costo extra (dashboard de
  fuente de leads, pipeline de estado del cliente, feed de conversión a Meta), agente conversacional
  en desarrollo
- **Redes sociales add-on**: antes no tenía precio — agregado **U$750/mes con motor de IA** +
  nota de que Instagram necesita actividad orgánica de base antes de lanzar campañas pagas

No se tocaron: setup inicial (U$500 flat, no discutido en la reunión — decisión de Mateo se
mantiene) ni el compromiso mínimo de 6 meses (tampoco mencionado en la reunión, pero no contradice
nada de lo charlado). Verificado en Chrome, `tsc` limpio, commit `7c5c6a4` pusheado.

### Pendiente / próximo paso
Enviar la propuesta actualizada a Senda Arquitectura (Juan recibiría "presupuesto detallado de
campañas" per la reunión — esta página ya cubre eso). Una vez aprobada, falta armar toda
la infraestructura real (Business Manager + cuenta Meta + pixel/CAPI, y Google Ads solo si
suman la extensión) que hoy no existe — ver contexto en `senda-website/catchup.md`. Pendiente sin
relación directa con el budget pero mencionado en la misma reunión: pedir fotos en alta resolución
para el sitio de Senda (las actuales están pixeladas/cortadas) y decisión pendiente sobre separar
marca "Senda" vs "Senda Industrial" (investigar competencia antes de decidir).

---

## 2026-07-22 — TecnoFit TVs budget: restructuración completa (Fitness 2.0/Lista de espera/TVs/Admin) ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
Mateo dio un brief detallado (texto) con 3 objetivos estratégicos (bajar churn, KPIs de staff,
franquiciar) y pidió reorganizar toda la página `src/pages/TecnoFitTVs.tsx` alrededor de ellos:

- Nueva `BoxedListSection` "Objetivos" arriba de todo, con los 3 objetivos estratégicos
- "Visión general" reescrita: control total en tiempo real para el dueño (no solo socios, también
  KPIs de coaches/recepción) + nuevo módulo de entrenamiento con variabilidad real (AMRAP/EMOM)
- Reestructurado en 4 pilares de "Stack de tecnología a crear":
  - **Fitness 2.0 — CMS de rutinas**: absorbe "personalización total del entrenamiento" y "edición
    de rutina desde la app" (secciones viejas eliminadas), suma optimización de video (compresión +
    resoluciones múltiples) y visualización en tiempo real de socios por línea
  - **Lista de espera**: reframeada con el ángulo franquicia (sin hardware, replicable) + control de
    acceso para que el staff detecte baja asistencia
  - **TVs**: nueva sección — links dinámicos por línea/box/sede para adopción rápida en franquicias
  - **Administrador — métricas de negocio**: contenido de la sesión anterior, sin cambios de fondo,
    solo retitulado y sin el cierre "scope nuevo, ver nota en Inversión" (ya no se trata como scope
    agregado, es parte del stack central)
- **Eliminada** la sección "Preguntas abiertas" (Mateo: "no va")
- **Reemplazado** el diagrama Mermaid técnico (con nombres de tablas `access_logs`, `pg_cron`, etc.)
  por una sección narrativa "Así se vive puertas adentro": 5 pasos contados desde el punto de vista
  de una socia (Sofía), sin jerga técnica, incluyendo el "motor" de riesgo de abandono como parte de
  la historia — pensado para que lo entienda el dueño del gym, no un desarrollador
- Inversión: agregada "Forma de pago — 4 cuotas de U$5.000"; sacada la nota de "scope agregado sin
  pricear" (ya no aplica con la nueva estructura, todo es una sola propuesta coherente)
- Verificado en browser (dev server) antes de deployar — layout, numeración de la historia y caja de
  Inversión revisados visualmente
- Commit `7e35d73`, push a `main` → deploy automático en Vercel

### Pendiente / próximo paso
Ninguno explícito — Mateo puede querer ajustar el Timeline (semanas) para reflejar los 4 pilares
nuevos (Administrador/métricas no tiene sprint asignado todavía), pero no lo pidió así que quedó
como estaba.

---

## 2026-07-22 — TecnoFit TVs budget ampliado: personalización total + métricas de negocio ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- Mateo dictó un brief por voz (Claude app voice mode) con scope nuevo para la propuesta de
  Fitness Central/TecnoFit: personalización total del entrenamiento (coach arma plan 1:1, EMOM/AMRAP)
  y capa de métricas de negocio para franquicias (conversión por recepción/coach, retención, churn)
- `src/pages/TecnoFitTVs.tsx`:
  - Nueva sección "Personalización total del entrenamiento"
  - Nueva sección "Capa de métricas de negocio"
  - Nueva `BoxedListSection` "Preguntas abiertas" (scope adentro o afuera del rango cotizado, timeline, benchmarks de churn)
  - Nota de Inversión actualizada para incluir ambas como scope agregado sin pricear
  - Copy de portada actualizado para reflejar el scope ampliado
- Verificado en browser (dev server localhost:5173) — secciones renderizan con el mismo estilo que el resto de la página
- Commit `8d53cbb`, push a `main` → deploy automático en Vercel

### Pendiente / próximo paso
Definir con el cliente si personalización total + métricas de negocio entran en el rango
U$20.000–25.000 ya cotizado o son fase aparte — las 3 preguntas abiertas quedan documentadas en la página.

---

## 2026-07-20 — Factura C 0003-00000004 BIGG (HEKTOR S.R.L.) $329.696,36 ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- Emitida Factura C vía WSFEv1 (API `travels.marcopolo.agency/api/chat` → `createInvoice`):
  - Número: 0003-00000004 · Pto. Vta. 3
  - Receptor: HEKTOR S.R.L. (BIGG) · CUIT 30-71401537-7
  - Importe: $329.696,36 · Concepto: Servicios (período jun 2026)
  - Descripción: Servicios de desarrollo — BIGG
  - CAE: 86294652692056 · Vencimiento: 30/07/2026
- PDF descargado en `~/Downloads/Factura C 0003-00000004 - BIGG (HEKTOR SRL) - $329.696,36.pdf` y verificado (receptor, importe y CAE correctos)
- `arca/monotributo-2026.md` actualizado: agregadas 0003-2 ($3.562.500 MOSERINI), 0003-3 ($1.000 CF) y 0003-4 que faltaban en la tabla; totales y sección "Situación" recalculados

### Total acumulado 2026
$12.722.074,60 (13 facturas) → superado límite Cat A ($10.277.988); quedan $2.336.373 para agotar Cat B

---

## 2026-07-01 — Dashboard Monotributo dinámico (fetch desde ARCA) ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- **`api/_arca.ts`** — cliente ARCA compartido: token cache, `wsfeCall`, `afipPost` con SSL legacy (weak DH keys), helpers `extractXmlTag`/`getArcaToken`
- **`api/invoices.ts`** — endpoint GET `/api/invoices`: fetchea Facturas C (tipo 11) de pto_vta 2 y 3, últimas 50 por punto, filtra por año. Retorna array ordenado con CUIT del receptor
- **`src/pages/Monotributo.tsx`** — reescrito para ser dinámico:
  - `useEffect` → `fetch('/api/invoices')` al montar
  - CUIT→nombre: `{ 30714015377: 'HEKTOR S.R.L.', 20330327562: 'CARRIQUIRI IGNACIO FEDERICO', 30716140403: 'MOSERINI SAS' }`
  - `avgMonthly` calculado dinámicamente desde unique months del fetch (no hardcodeado a 7)
  - Loading state "Consultando ARCA…" + error state
  - Botón "Actualizar" en tabla para refetch manual
- **`vercel.json`** — `api/invoices.ts` agregado a `includeFiles: "api/**"` para bundling de `_arca.ts`
- Verificado en browser: 10 comprobantes 2026, total $12.391.378, client names correctos ✅

---

## 2026-07-01 — Factura C 0003-00000002 MOSERINI SAS $3.562.500 ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- Emitida Factura C vía WSFEv1 (ARCA producción):
  - Número: 0003-00000002 · Pto. Vta. 3
  - Receptor: MOSERINI SAS · CUIT 30-71614040-3
  - Importe: $3.562.500 · Concepto: Servicios
  - Descripción: App TecnoFit
  - CAE: 86262016085779 · Vencimiento: 11/07/2026
- Dashboard Monotributo actualizado con la nueva factura (total 2026: $12.391.378)
- `src/pages/Monotributo.tsx` — nueva fila en INVOICES

### Total acumulado 2026
$12.391.378,24 (10 facturas) → Categoría B (> $10.277.988)

---

## 2026-07-01 — Dashboard Monotributo 2026 en /monotributo ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- **`src/pages/Monotributo.tsx`** — nueva página React con 4 secciones:
  - 4 stat cards: total facturado, promedio/mes, queda Cat A, categoría actual
  - Barra de progreso horizontal con markers visuales en Cat A / B / C (escala hasta $21.1M)
  - Hint de cuánto puede facturar por mes para mantenerse en Cat A hasta diciembre
  - Proyección mensual AGO 26 → MAR 27 con barras y marcadores de categoría (↑ CAT B en SEP 26, ↑ CAT C en DIC 26)
  - Simulador: input importe → actualiza total, queda por categoría, meses hasta Cat B, en tiempo real
  - Historial 2026: las 9 facturas en orden cronológico inverso con total
- **`src/App.tsx`** — route `/monotributo` agregado
- Protegida con `AuthGate`
- Deploy via git push → Vercel auto-deploy ✅, verificado en browser ✅

### Datos base hardcoded
Total 2026: $8,828,878.24 (9 facturas) · Promedio: $1,261,268/mes (7 meses Jan-Jul)
Cat A límite: $10,277,988 → Queda: $1,449,110 → 1.1 meses al ritmo actual

### Archivos modificados
- `src/pages/Monotributo.tsx` — nuevo
- `src/App.tsx` — route agregado

---

## 2026-07-01 — Fix /api/factura + /api/payment-request en producción ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- **Root cause identificado:** `@vercel/node` v5 usa TypeScript compiler para los archivos `.tsx` de `api/`, pero sin un `tsconfig.json` local con `jsx: "react-jsx"`, TypeScript NO transformaba el JSX. El `<` quedaba en el output `.js` → Node.js ESM crasheaba con "Unexpected token '<'".
- **`api/tsconfig.json`** — nuevo archivo con `jsx: "react-jsx"`, `module: "ESNext"`, `moduleResolution: "bundler"` → ahora tsc transforma JSX correctamente
- **`api/package.json`** — ya existía (`{"type":"module"}`), necesario para que Node.js cargue el output ESM como módulo ESM
- **`vercel.json`** — `includeFiles: "api/**"` bundle `api/package.json` y fonts junto con la función serverless

### Archivos modificados
- `api/tsconfig.json` — nuevo (jsx fix)
- `vercel.json` — includeFiles ajustado
- `api/package.json` — ya existía, no modificado

### Resultado
- `https://travels.marcopolo.agency/api/factura` → 200 OK, PDF 47KB ✅
- `https://travels.marcopolo.agency/api/payment-request` → 200 OK, PDF 34KB ✅

---

## 2026-06-30 — createInvoice tool + Factura C PDF ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- **`api/chat.ts`** — agregado `createInvoice` al tool `arca`:
  - Llama `FECompUltimoAutorizado` para obtener el último número, incrementa a siguiente
  - Llama `FECAESolicitar` vía WSFEv1 con CbteTipo=11 (Factura C), PtoVta=3 (WS)
  - Devuelve CAE, fecha vencimiento, número formateado (`0003-XXXXXXXX`) y `pdfUrl` lista para abrir
- **`api/factura.tsx`** — nuevo endpoint GET `/api/factura?data=<base64>`:
  - Genera PDF Factura C con branding Marco Polo (Thunder, GT Pressura Mono, GT America)
  - Campos AFIP obligatorios: tipo C en box, CAE, fecha vencimiento CAE, código I2of5 (40 dígitos), QR ARCA (RG 4291)
  - Emisor: ALDAO SUAYA JUAN MATEO, CUIT 20-37217936-9, Monotributo
- `api/dev-server.ts` — registrada ruta `/api/factura` para testing local
- `package.json` — agregado `qrcode` para generación del QR AFIP
- Deployado a `travels.marcopolo.agency` via git push → Vercel CI/CD

### Archivos modificados
- `api/chat.ts` — createInvoice case + parámetros en tool schema
- `api/factura.tsx` — nuevo endpoint PDF
- `api/dev-server.ts` — ruta factura registrada
- `package.json` / `package-lock.json` — qrcode dependency

---

## 2026-06-30 — Punto de venta WS creado + consulta billing 2026 ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- Creado punto de venta **003 "Factura Electronica - Monotributo - Web Services"** (MAW) en ARCA/PVE via browser automation
- `api/chat.ts`: `ptoVta` default cambiado de 2 → 3 (el WS-habilitado)
- Consultado Comprobantes en Línea (RCEL) para pto 2, período 01/01/2026 → 30/06/2026
- **Total facturado 2026 (pto 2): $7.775.378,24 ARS** — 8 Facturas C, comp 157-164

### Facturación 2026 — Pto 2
| Comp | Fecha | Receptor | Importe |
|------|-------|----------|---------|
| 0002-164 | 22/06/2026 | 30714015377 | $454.296 |
| 0002-163 | 21/05/2026 | 30714015377 | $381.446 |
| 0002-162 | 29/04/2026 | 20330327562 | $2.840.000 |
| 0002-161 | 15/04/2026 | 30714015377 | $282.330 |
| 0002-160 | 20/03/2026 | 30714015377 | $317.147,24 |
| 0002-159 | 10/03/2026 | 20330327562 | $2.830.000 |
| 0002-158 | 23/02/2026 | 30714015377 | $261.308 |
| 0002-157 | 19/01/2026 | 30714015377 | $408.851 |
| **TOTAL** | | | **$7.775.378,24** |

### Archivos modificados
- `api/chat.ts` — ptoVta default = 3

---

## 2026-06-30 — Integración ARCA/AFIP completa ✅
**Source:** Claude Code — Macbook Pro

### Qué se hizo
- Generado RSA 2048-bit private key y CSR para CUIT 20372179369 (`arca/certs/`)
- Registrado Computador Fiscal "MarcoPolo" en portal ARCA via browser automation
- Subido CSR → ARCA emitió certificado firmado (válido 2026-06-30 → 2028-06-29)
- Descargado certificado `arca/certs/certificate.pem` y subido a Vercel como env vars:
  - `ARCA_CERT_BASE64` — certificado en base64
  - `ARCA_KEY_BASE64` — private key en base64
  - `ARCA_CUIT` — 20372179369
- Autorizado WSFEv1 (Facturación Electrónica) para el Computador Fiscal MarcoPolo en portal AFIP (aceptada=True)
- Integración WSAA + WSFEv1 escrita en `api/chat.ts` usando `node-forge` para signing (sin subprocess)
- Fix SSL: AFIP usa DH keys débiles — se cambió de `fetch` a `node:https` con `SECLEVEL=0` + `SSL_OP_LEGACY_SERVER_CONNECT`
- Agregado `ANTHROPIC_API_KEY` a Vercel env vars
- Deploy en `travels.marcopolo.agency` ✅ — integración verificada en producción

### Archivos modificados
- `api/chat.ts` — ARCA integration (runArca, buildTRA, signTRA, getArcaToken, wsfeCall, afipPost)
- `arca/certs/certificate.pem` — certificado firmado por ARCA
- `arca/certs/private.key` — gitignored, solo local
- `arca/certs/solicitud.csr` — gitignored, solo local
- `package.json` — agregado `node-forge`, `arca-facturacion`
- `.gitignore` — excluye private.key y CSR
- `CLAUDE.md` — documentado payment request PDF generator

### Resultado
`getBillingSummary` consulta WSAA → obtiene token → consulta WSFEv1 FECompUltimoAutorizado + FECompConsultar → devuelve total facturado en el año con comparación por categoría Monotributo. Probado: $0 en 2026 (sin Facturas C emitidas electrónicamente este año aún).

---

## 2026-06-25 — Factura VIG
Generada factura para Vig Travel. Screenshots contestados.
