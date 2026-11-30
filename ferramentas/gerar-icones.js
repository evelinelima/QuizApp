// Gera os ícones PNG do app (web e Android) a partir do mesmo desenho.
// Uso: node ferramentas/gerar-icones.js   (precisa do Playwright com Chromium)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const RES = path.join(RAIZ, 'app/src/main/res');
const AZUL = '#2647D0';

// As 4 bolinhas do cartão-resposta, com a C marcada, num quadro de 512.
const BOLINHAS = `
  <circle cx="178" cy="178" r="76" fill="#F76707"/>
  <circle cx="334" cy="178" r="76" fill="#22B8CF"/>
  <circle cx="178" cy="334" r="76" fill="#FCC419"/>
  <circle cx="334" cy="334" r="76" fill="#9775FA"/>
  <path d="M140 336l26 26 54-56" fill="none" stroke="#1A2340" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`;

const svg = (fundo, escala) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  ${fundo}<g transform="translate(256 256) scale(${escala}) translate(-256 -256)">${BOLINHAS}</g></svg>`;

const ICONE_ARREDONDADO = svg(`<rect width="512" height="512" rx="116" fill="${AZUL}"/>`, 1);
const ICONE_QUADRADO = svg(`<rect width="512" height="512" fill="${AZUL}"/>`, 1);  // "maskable": o sistema recorta
const FRENTE_ADAPTAVEL = svg('', 0.78);                                              // Android 8+: só a frente, fundo vem de cor

const DENSIDADES = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };

async function salvar(page, html, largura, altura, destino, transparente) {
  await page.setViewportSize({ width: largura, height: altura });
  await page.setContent(`<!doctype html><html><head>
    <link rel="stylesheet" href="file://${path.join(RAIZ, 'web/fontes.css')}">
    <style>html,body{margin:0;width:${largura}px;height:${altura}px;overflow:hidden;background:transparent}</style>
    </head><body>${html}</body></html>`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  await page.screenshot({ path: destino, omitBackground: !!transparente });
  console.log('gerado', path.relative(RAIZ, destino));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });

  // Web (PWA): ícones para instalar no Windows, Android e TV
  await salvar(page, ICONE_ARREDONDADO, 192, 192, path.join(RAIZ, 'web/icones/icone-192.png'), true);
  await salvar(page, ICONE_ARREDONDADO, 512, 512, path.join(RAIZ, 'web/icones/icone-512.png'), true);
  await salvar(page, ICONE_QUADRADO, 512, 512, path.join(RAIZ, 'web/icones/icone-maskable-512.png'));

  // Android: ícone tradicional (48dp) e frente do ícone adaptável (108dp)
  for (const [nome, fator] of Object.entries(DENSIDADES)) {
    await salvar(page, ICONE_ARREDONDADO, 48 * fator, 48 * fator, path.join(RES, `mipmap-${nome}/ic_launcher.png`), true);
    await salvar(page, FRENTE_ADAPTAVEL, 108 * fator, 108 * fator, path.join(RES, `mipmap-${nome}/ic_launcher_foreground.png`), true);
  }

  // Android TV: banner 320x180 que aparece na tela inicial da TV
  const banner = `<div style="width:320px;height:180px;background:${AZUL};display:flex;align-items:center;justify-content:center">
    <div style="width:104px;height:104px">${svg('', 1.25)}</div>
    <span style="font:600 64px/1 Fredoka, sans-serif;color:#fff;margin-left:14px">Quiz</span></div>`;
  await salvar(page, banner, 320, 180, path.join(RES, 'drawable-xhdpi/banner.png'));

  await browser.close();
})();
