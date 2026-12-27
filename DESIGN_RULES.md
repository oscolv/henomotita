# DESIGN_RULES.md — henomotita.mx

> Contexto obligatorio para cualquier cambio visual en henomotita.mx.
> Sustituye a las reglas de la versión de una sola página (papel, terracota y Source Serif 4).

## 1. Identidad

| Elemento | Valor |
|----------|-------|
| Colores | `--sol #F6C62F`, `--tinta #1C2A20`, `--verde #2B4A2E`, `--musgo #C9D6C8`, `--tezontle #A3341F`, `--hoja #2F6B3A` y blanco |
| Títulos | Sansita 700 y 800 |
| Texto | Asap 400 a 700, mínimo 15 px |
| Esquinas | 8 px en botones y campos, 10 px en notas y avisos |
| Ilustración | Mezquite, bolas de heno y valle propios, en `images/ilustraciones/` |
| Tono | Directo, para gente del valle: primero qué hacer, luego la explicación |

Los colores se usan por medio de las variables de `css/sitio.css`.

- **Sol:** portada, barra superior y la acción o el nivel elegido.
- **Tezontle:** advertencias, errores y cifras de daño. No es color decorativo.
- **Verde:** encabezados y llamados a las brigadas.
- **Musgo:** fondo de las secciones alternas.

## 2. Composición

- "Clasificar mi planta" es la acción principal de la portada. No poner otra con el mismo peso junto a ella.
- Las secciones se distinguen por fondos de color completos, no por cajas dentro de cajas.
- Una etiqueta solo se agrega si dice algo que el título no dice.
- Las páginas de guía llevan título y una frase de resumen. Si tienen varias secciones, llevan un índice (`.indice`) que se queda fijo al bajar.
- Todo debe funcionar a 360 px de ancho, sin desplazamiento horizontal. Las tablas anchas se desplazan dentro de `.scroll`.

## 3. Componentes

Antes de crear uno nuevo, usar los de `css/sitio.css`: `.tarjeta`, `.nota` (con `.aviso` o `.alerta`), `.pasos`, `.comparacion`, `.calendario`, `.cifra`, `.metodo`, `.referencia`. Para texto con imagen al lado: `.con-figura`, `.con-lateral` y `.con-mapa`.

## 4. Lo que no va

1. Colores o tipografías fuera de la tabla.
2. Gradientes y sombras decorativas.
3. Emojis como íconos o librerías genéricas de íconos.
4. Fotos de personas identificables.
5. Animaciones de entrada. El árbol de la portada es lo único que se anima, y respeta `prefers-reduced-motion`.

## 5. Textos

- Hablar de tú, con frases cortas y palabras de uso común. Si hace falta un término técnico, explicarlo ahí mismo.
- Títulos con mayúscula solo al inicio.
- Cada dato se explica a fondo en una sola página; las demás enlazan a ella.
- Las cifras llevan su fuente, con enlace a su ficha en `/referencias`. Si no se puede comprobar en el original, no se publica. No poner entre comillas una frase que no sea cita textual.
- Seguridad y destino del material se explican solo en `/control` (`#ayuda` y `#material`). Las demás páginas enlazan ahí y no dan reglas distintas.
- La cobertura se mide en una rama; el nivel (0, 1 a 25, 26 a 50, 51 a 75 y más de 75 %) es la proporción de ramas con heno en el árbol.
- Evitar guiones largos, símbolos en lugar de palabras (≥, ×, →) y frases de adorno.

## 6. Accesibilidad

- Botones y enlaces principales de al menos 44 px de alto.
- Foco visible en todo elemento interactivo.
- El color nunca es la única señal: el nivel elegido también cambia el texto y `aria-pressed`.
- Toda imagen con información lleva `alt`; las decorativas, `alt=""`.
