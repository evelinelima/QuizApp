// Monta dist/site: os arquivos do app (pasta web/) prontos para publicar como site no
// GitHub Pages, num repositório público separado (ex.: evelinelima/quiz). Assim o site
// fica aberto para todos, e este repositório (com a chave de assinatura do APK) continua privado.
//
// Uso: node ferramentas/preparar-site.mjs
import { cpSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const destino = join(raiz, 'dist', 'site');

rmSync(destino, { recursive: true, force: true });
cpSync(join(raiz, 'web'), destino, { recursive: true });

// Publica os arquivos como estão (sem o processamento Jekyll do GitHub Pages)
writeFileSync(join(destino, '.nojekyll'), '');

writeFileSync(join(destino, 'README.md'), `# Quiz

Quiz de perguntas com 4 alternativas, para abrir pelo navegador do celular, do computador ou da TV.
O endereço do site aparece em **Settings → Pages** deste repositório.

- No Chrome ou no Edge, o botão **Instalar** coloca o Quiz como aplicativo no aparelho. Depois de instalado, ele funciona sem internet.
- Cada pessoa cadastra as próprias perguntas, que ficam guardadas no aparelho dela.
- Para usar as perguntas de outra pessoa: ela usa **Minhas perguntas → Exportar** e manda o arquivo, e você usa **Importar**.

Este repositório só guarda o site, que é publicado a partir do projeto principal. Não edite os arquivos aqui.
`);

console.log('Site pronto em ' + destino);
