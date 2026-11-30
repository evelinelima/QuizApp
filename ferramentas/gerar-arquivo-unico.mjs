// Junta o app inteiro (HTML, estilos, fontes e scripts) num único arquivo: dist/Quiz.html.
// Esse arquivo abre com dois cliques no Windows, ou direto de um pendrive, sem internet.
//
// Uso:  node ferramentas/gerar-arquivo-unico.mjs            -> dist/Quiz.html
//       node ferramentas/gerar-arquivo-unico.mjs --previa   -> dist/previa.html (versão para a prévia no Claude)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const web = join(raiz, 'web');
const previa = process.argv.includes('--previa');
const ler = (arquivo) => readFileSync(join(web, arquivo), 'utf8');

let html = ler('index.html');

// Estilos e scripts entram no próprio HTML (funções de troca evitam problemas com "$" no conteúdo).
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, arq) => `<style>\n${ler(arq)}\n</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, arq) => `<script>\n${ler(arq)}\n</script>`);

// Manifesto e ícone PNG dependem de arquivos ao lado; o ícone SVG vira data URI.
html = html.replace(/<link rel="manifest"[^>]*>\n/, '').replace(/<link rel="apple-touch-icon"[^>]*>\n/, '');
html = html.replace(/<link rel="icon"[^>]*>/, () => `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(ler('icones/icone.svg'))}">`);

let destino = join(raiz, 'dist', 'Quiz.html');

if (previa) {
  // A prévia do Claude monta o <head>/<body> sozinha: entram só título, estilos e conteúdo.
  const cabeca = html.match(/<head>([\s\S]*)<\/head>/)[1];
  const corpo = html.match(/<body>([\s\S]*)<\/body>/)[1];
  const estilos = cabeca.match(/<style>[\s\S]*?<\/style>/g).join('\n');
  html = '<title>Prévia do Quiz</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n' +
    estilos + '\n<script>window.QUIZ_PREVIA = true;</script>\n' + corpo;
  destino = join(raiz, 'dist', 'previa.html');
}

mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, html);
console.log(`Gerado ${destino} (${Math.round(html.length / 1024)} KB)`);
