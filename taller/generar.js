// Genera ../taller-01-heno-motita.pdf a partir de taller-01.html.
// Uso: npm install --no-save playwright && node taller/generar.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  await pagina.goto('file://' + path.join(__dirname, 'taller-01.html'));
  await pagina.evaluate(() => document.fonts.ready);
  const cortadas = await pagina.evaluate(() => [...document.querySelectorAll('.hoja')]
    .map((hoja, i) => {
      const pie = hoja.querySelector(':scope > footer').getBoundingClientRect().top;
      const fin = Math.max(...[...hoja.children].filter((e) => e.tagName !== 'FOOTER').map((e) => e.getBoundingClientRect().bottom));
      return fin > pie ? i + 1 : 0;
    }).filter(Boolean));
  if (cortadas.length) throw new Error('El texto no cabe en las páginas: ' + cortadas.join(', '));
  await pagina.pdf({ path: path.join(__dirname, '..', 'taller-01-heno-motita.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  await navegador.close();
})();
