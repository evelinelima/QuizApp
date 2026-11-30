# Quiz

App de perguntas com 4 alternativas. O mesmo app abre no **celular Android**, no **Windows** e na **TV interativa**, com toque, mouse, teclado ou controle remoto.

- Cadastre as perguntas e marque a alternativa correta pelo próprio app (**Minhas perguntas**). Não há limite: 40, 100... Para cadastrar muitas seguidas, use **Salvar e escrever outra**.
- Cada partida usa só parte do banco, por exemplo **10 de 40** (veja "Rodadas" abaixo).
- Funciona sem internet, e as perguntas ficam salvas no aparelho.
- Tema claro ("caderno") e escuro ("lousa"), três tamanhos de texto e sons que podem ser desligados (em **Ajustes**).
- No final aparece o **gabarito**, com a resposta marcada e a correta de cada pergunta.

## Como abrir

| Onde | Como |
|---|---|
| **Windows** | Clique duas vezes em `Quiz.html`. Abre no Edge ou no Chrome. Para tela cheia, use o botão no canto ou a tecla F11. |
| **TV interativa / painel com Android** | Instale o `Quiz.apk` (copie por pendrive e abra no gerenciador de arquivos). Ele aparece na lista de apps, e na tela inicial se for Android TV. |
| **Celular Android** | Instale o `Quiz.apk`. O Android pede para permitir "instalar apps desconhecidos" na primeira vez. |
| **Qualquer TV com navegador** | Abra o endereço do site (veja "Publicar como site" abaixo). |

### Atualizar o app sem perder as perguntas

Para atualizar, instale o `Quiz.apk` novo **por cima** do antigo, **sem desinstalar**. As perguntas continuam lá. Isso funciona porque todo APK do projeto é assinado com a mesma chave (`app/chave-assinatura.keystore`). Desinstalar o app apaga as perguntas guardadas no aparelho, então, por segurança, use **Exportar** de vez em quando para ter uma cópia.

A chave é de teste (senha padrão `android`), feita para instalar à mão, não para a Play Store. Se este repositório ficar **público**, qualquer pessoa poderá assinar um APK que se instala por cima do seu. Nesse caso, guarde a chave num *secret* do GitHub em vez de deixá-la no repositório.

### Temas

Cada pergunta tem um tema (Matemática, Ciências, Inglês...).

- **No editor:** toque num tema que já existe ou escreva um novo. Se escrever "matematica", o app entende que é "Matemática".
- **Em Minhas perguntas:** a lista aparece separada por tema, com um filtro para ver só um tema. Com um tema filtrado, **Adicionar** já cria a pergunta nele. O botão **Renomear**, ao lado de cada tema, muda o nome em todas as perguntas daquele tema de uma vez.
- **No jogo:** o tema aparece em cima de cada pergunta. No resultado, a parte **Por tema** mostra os acertos de cada tema, para saber o que revisar.
- **Perguntas sem tema** ficam em "Sem tema". As 40 de exemplo já vêm separadas em 6 temas.

### Rodadas: jogar com só algumas perguntas

Ao tocar em **Começar**, aparece a tela **Nova rodada**:

- **Quais temas?** Todos, ou só os que você marcar (ex.: só Matemática, ou Ciências e Geografia).
- **Quantas perguntas?** 5, 10, 15, 20 ou todas. A escolha fica salva para as próximas vezes.
- **Sortear**: o app sorteia as perguntas sem repetir até saírem todas. Com 40 perguntas e rodadas de 10, quatro rodadas passam pelas 40. Depois começa um sorteio novo. Uma pergunta só conta como "já saiu" quando é respondida. O botão **Recomeçar o sorteio** zera isso, por exemplo para uma turma nova.
- **Eu escolho**: você marca na lista quais perguntas entram, até o limite escolhido. **Completar sorteando** preenche as vagas que faltam.
- **Misturar a ordem das perguntas**: liga ou desliga o embaralhamento da ordem.

### Levar as perguntas de um aparelho para outro

Cada aparelho guarda as próprias perguntas. Para levar as perguntas do computador para a TV:

1. No computador: **Minhas perguntas → Exportar**. Isso salva um arquivo `.json`.
2. Copie o arquivo para a TV (pendrive, e-mail, nuvem).
3. Na TV: **Minhas perguntas → Importar** e escolha o arquivo. Dá para **juntar** com as perguntas que já estão lá ou **substituir** todas.

### Controle remoto e teclado

- **Setas**: andam entre os botões. **OK/Enter**: escolhe.
- **1, 2, 3, 4** ou **A, B, C, D**: respondem direto.
- **Voltar/Esc**: volta uma tela. No meio do quiz, pede confirmação antes de sair.

## Para quem programa

```
web/                  ← o app (HTML, CSS e JavaScript), usado em todas as plataformas
  index.html
  estilo.css          ← visual (cores, tamanhos, temas)
  app.js              ← telas e funcionamento
  regras.js           ← partes para personalizar (embaralhar alternativas, validar perguntas)
  fontes.css          ← fontes Lexend e Fredoka embutidas (gerado)
  manifest.webmanifest, sw.js, icones/   ← instalação como app pelo site e modo offline
app/                  ← "moldura" Android: uma WebView que abre a pasta web/
ferramentas/
  gerar-arquivo-unico.mjs  ← gera dist/Quiz.html (tudo num arquivo só)
  gerar-icones.js          ← gera os ícones PNG e o banner da Android TV
```

O JavaScript usa só recursos "clássicos", sem `?.`, `??` ou spread em objetos, e o CSS evita `gap` em flexbox e `color-mix`. Isso é de propósito: TVs e painéis de sala de aula costumam ter navegador desatualizado.

### Gerar os arquivos

```bash
node ferramentas/gerar-arquivo-unico.mjs
```

```bash
./gradlew assembleDebug
```

O APK sai em `app/build/outputs/apk/debug/app-debug.apk`. Também dá para abrir a pasta no Android Studio e clicar em Run.

No GitHub, o workflow **Gerar APK e Quiz.html** roda a cada push e deixa os dois arquivos para baixar na aba **Actions**.

### Publicar como site

1. No repositório, ative **Settings → Pages → Source: GitHub Actions**. Em conta gratuita do GitHub, o Pages só funciona em repositório **público**.
2. Em **Actions → Publicar site → Run workflow**, coloque a pasta `web/` no ar, num endereço como `https://SEU-USUARIO.github.io/QuizApp/`. Repita esse passo depois de cada mudança.

Por esse endereço:

- **Windows**: no Edge, menu **⋯ → Aplicativos → Instalar este site como aplicativo**. O quiz ganha ícone no menu Iniciar e abre numa janela própria, inclusive sem internet.
- **TV**: abra o endereço no navegador da TV.
