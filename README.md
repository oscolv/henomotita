# henomotita.mx

Sitio web de referencia para el control y prevención del heno motita (*Tillandsia recurvata*) en el Valle del Mezquital, Hidalgo, México.

## Estructura del proyecto

```
index.html                    Portada
que-es.html, control.html…    Una página por tema (ver tabla)
css/sitio.css                 Estilos de todas las páginas
js/sitio.js                   Menú, índice, niveles, calendario, filtro, formulario y enlaces antiguos
images/                       Fotografías
images/ilustraciones/         Logotipo e ilustraciones SVG
taller/                       Fuente del taller en PDF (HTML) y su generador; no se publica
taller-01-heno-motita.pdf     Taller 1: Primera campaña de control (30 min, 5 módulos + ZRE)
404.html                      Página para direcciones que no existen
robots.txt, sitemap.xml       Para buscadores
DESIGN_RULES.md               Reglas de diseño
wrangler.toml                 Configuración de Cloudflare Workers
_headers                      Cabeceras de seguridad (CSP, X-Frame-Options, etc.)
_redirects                    Redirecciones URL
.github/workflows/deploy.yml  Despliegue automático vía GitHub Actions
```

El sitio es HTML estático, sin paso de compilación. La barra superior y el pie se repiten en cada archivo: un cambio en el menú se hace en las nueve páginas.

## Páginas del sitio

| Dirección | Contenido |
|-----------|-----------|
| `/` | Portada: clasificar una planta, niveles, cómo reconocerlo, cuándo y cómo quitarlo |
| `/que-es` | La planta, el daño al árbol y los municipios afectados |
| `/control` | Elegir método, seguridad, retiro a mano, poda, bicarbonato, calendario, predios y control biológico |
| `/prevencion` | Cinco acciones y ocho errores comunes |
| `/brigadas` | Antes de salir, elegir el árbol, en el árbol, al terminar y taller en PDF |
| `/decreto` | Zona de Restauración Ecológica Presa Endhó (DOF 26/09/2024) |
| `/preguntas` | Preguntas frecuentes |
| `/referencias` | Fuentes científicas e institucionales |
| `/unete` | Formulario de inscripción a brigadas |

Los enlaces de la versión anterior (`/#metodos`, `/#zre`, etc.) llevan a la página nueva; la lista está en `js/sitio.js`.

Para verlo en local con las mismas direcciones que en producción: `npx wrangler dev`.

## Despliegue

El sitio se despliega automáticamente en Cloudflare Workers cada vez que se hace `git push` a la rama `main`, usando el workflow `.github/workflows/deploy.yml`.

**Requisito:** el secreto `CLOUDFLARE_API_TOKEN` debe estar configurado en GitHub → Settings → Secrets and variables → Actions.

Para despliegue manual desde terminal:

```bash
npx wrangler deploy
```

## Formulario de contacto

El formulario usa [FormSubmit.co](https://formsubmit.co) sin backend propio. El endpoint está configurado en `js/sitio.js`:

```js
var FORM_ENDPOINT = 'https://formsubmit.co/ajax/...';
```

La primera vez que alguien envía el formulario, FormSubmit envía un correo de verificación al destinatario. Una vez confirmado, los envíos llegan automáticamente. No se requiere cuenta ni servidor.

## Talleres de capacitación

La fuente del taller es `taller/taller-01.html`, con los estilos del sitio. Para generar `taller-01-heno-motita.pdf` (8 páginas) se necesita Node:

```bash
npm install --no-save playwright && npx playwright install chromium
node taller/generar.js
```

El generador se detiene si el texto no cabe en una página. Al cambiar una indicación en `/control` o `/brigadas`, cambiarla también en el taller.

## Marco normativo

El sitio incluye una página dedicada al **Decreto de Zona de Restauración Ecológica de la Presa Endhó** (DOF 26/09/2024), que declara 36,637 ha del Valle del Mezquital como ZRE y nombra explícitamente al heno motita como especie invasora de control obligatorio en 8 municipios:

Atitalaquia · Atotonilco de Tula · Tepeji del Río · Tepetitlán · Tezontepec de Aldama · Tlahuelilpan · Tlaxcoapan · Tula de Allende

## Fuentes científicas

El contenido está basado en artículos revisados por pares, documentos de CONAFOR, INIFAP, SEMARNAT y estudios de la Universidad Tecnológica Tula-Tepeji (UTTT), la UNAM y la UAEH. Las referencias completas se listan en la sección "Referencias" del sitio.

## Licencia

Contenido de libre acceso para uso educativo y de divulgación científica.
