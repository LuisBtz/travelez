# The Travel Coven — Landing Page
## Archivos entregados

- `index.html` — Landing page completa (HTML + CSS + JS en un solo archivo)
- `LOGO_the_travel_coven.png` — Logo oficial del Travel Coven
- `LEEME_DESARROLLADOR.md` — Este archivo

---

## Checklist antes de lanzar

### 1. Número de WhatsApp
En `index.html`, busca la sección `CONFIG` al final del archivo (cerca de la línea 1700):
```js
const CONFIG = {
  waNumber: '521XXXXXXXXXX', // ← REEMPLAZA con el número real
```
Formato: código de país + número, sin espacios ni +. Ejemplo: `521234567890`

### 2. Fotos de Macy
Busca los comentarios `<!-- REPLACE:` en el HTML. Hay 2 lugares:
- **Hero:** reemplaza el texto "M" dentro de `.hero__avatar` con:
  `<img src="foto-macy.jpg" alt="Macy — Travel Bestie" loading="eager">`
- **Sección Macy:** reemplaza el "M" dentro de `.macy-sec__av` con:
  `<img src="foto-macy-perfil.jpg" alt="Macy" loading="lazy">`

### 3. Fotos de destinos (strip)
Las clases `.dest--1` a `.dest--4` tienen gradientes de color como placeholder.
Reemplaza el background de cada `.dest__bg` con una imagen real:
```css
.dest--1 .dest__bg { background-image: url('crucero.jpg'); }
.dest--2 .dest__bg { background-image: url('disney.jpg'); }
.dest--3 .dest__bg { background-image: url('europa.jpg'); }
.dest--4 .dest__bg { background-image: url('playa.jpg'); }
```
**Fuentes gratuitas para agentes:** mediaroom.msccruises.com · disneyparks.disney.go.com/media

### 4. Embed de TikTok
Busca el comentario `<!-- TikTok embed placeholder -->` y reemplaza el bloque `.tiktok-embed` completo con el embed oficial de TikTok:
```html
<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@travelezviajes/video/VIDEO_ID" data-video-id="VIDEO_ID">
  <section></section>
</blockquote>
<script async src="https://www.tiktok.com/embed.js"></script>
```

### 5. Número de agentes activas
En `CONFIG`, actualiza el contador:
```js
covenCount: 312,  // ← número real de agentes
spotsLeft: 4      // ← lugares disponibles este mes (actualizar manualmente o con backend)
```

### 6. Open Graph image
Crea una imagen de 1200×630px con el logo del Travel Coven + foto de Macy + headline.
Guárdala como `og-image.jpg` en la raíz del proyecto.
Luego actualiza en el `<head>`:
```html
<meta property="og:image" content="https://travelez.com.mx/og-image.jpg">
```

### 7. Pixel de Meta + Google Analytics
Pega los scripts de tracking justo antes del cierre de `</head>`:
```html
<!-- Meta Pixel -->
<script>!function(f,b,e,v,n,t,s)...</script>
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
```

---

## Actualización del URL canónico
Busca en el `<head>`:
```html
<link rel="canonical" href="https://travelez.com.mx/agentes">
```
Reemplaza con el URL real donde va a vivir la página.

---

## Favicon
Agrega estos archivos en la raíz del proyecto:
- `favicon.png` (32×32px)
- `apple-touch-icon.png` (180×180px)

---

## Estructura de archivos recomendada
```
/travelez-agentes/
  index.html
  LOGO_the_travel_coven.png
  og-image.jpg
  favicon.png
  apple-touch-icon.png
  img/
    foto-macy.jpg         (hero — tamaño mínimo 400×400px)
    foto-macy-perfil.jpg  (sección Macy — tamaño mínimo 140×140px)
    crucero.jpg           (dest strip — tamaño mínimo 120×200px)
    disney.jpg
    europa.jpg
    playa.jpg
```

---

## Notas técnicas
- Todo el CSS y JS está en el mismo `index.html` para simplificar el deploy
- Las imágenes usan `loading="lazy"` excepto la del hero que usa `loading="eager"`
- El archivo respeta `prefers-reduced-motion` para usuarios con sensibilidad al movimiento
- Todos los botones interactivos tienen `aria-label` para accesibilidad
- El FAQ y el Accordion usan `aria-expanded` para lectores de pantalla
- Compatible con: Chrome, Safari, Firefox, Edge (últimas 2 versiones) + iOS Safari + Chrome Android

## Soporte
¿Dudas? Cualquier ajuste de diseño se hace en la sección de estilos `<style>` del `<head>`.
Los colores principales están en `:root` al inicio del CSS.
