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
| **Qualquer aparelho com navegador** | Abra o endereço do site (veja "Site para outras pessoas" abaixo). No Chrome ou no Edge, o botão **Instalar** coloca o Quiz como aplicativo. |

### Atualizar o app sem perder as perguntas

Para atualizar, instale o `Quiz.apk` novo **por cima** do antigo, **sem desinstalar**. As perguntas continuam lá. Isso funciona porque todo APK do projeto é assinado com a mesma chave (`app/chave-assinatura.keystore`). Desinstalar o app apaga as perguntas guardadas no aparelho, então, por segurança, use **Exportar** de vez em quando para ter uma cópia.

A chave é de teste (senha padrão `android`), feita para instalar à mão, não para a Play Store. Se este repositório ficar **público**, qualquer pessoa poderá assinar um APK que se instala por cima do seu. Nesse caso, guarde a chave num *secret* do GitHub em vez de deixá-la no repositório.

### Temas

Cada pergunta tem um tema (Matemática, Ciências, Inglês...).

- **No editor:** toque num tema que já existe ou escreva um novo. Se escrever "matematica", o app entende que é "Matemática".
- **Em Minhas perguntas:** a lista aparece separada por tema, com um filtro para ver só um tema. Com um tema filtrado, **Adicionar** já cria a pergunta nele. O botão **Renomear**, ao lado de cada tema, muda o nome em todas as perguntas daquele tema de uma vez.
- **No jogo:** o tema aparece em cima de cada pergunta. No resultado, a parte **Por tema** mostra os acertos de cada tema, para saber o que revisar.
- **Perguntas sem tema** ficam em "Sem tema". As 206 de exemplo já vêm separadas em 13 temas: 40 de matérias da escola, 21 sobre a história da Copa do Mundo, 45 do quiz literário (Harry Potter, Percy Jackson e O Senhor dos Anéis, 15 de cada), 20 de clássicos infantis, 30 de clássicos brasileiros e 50 de inglês.

### Níveis de dificuldade

Cada pergunta é **Fácil**, **Média** ou **Difícil**. O nível aparece com três barrinhas, como o sinal do celular: ▮▯▯ fácil, ▮▮▯ médio, ▮▮▮ difícil.

- **No editor:** escolha o nível de cada pergunta. Perguntas novas começam como Médio.
- **Em Minhas perguntas:** cada cartão mostra o nível, e há um filtro por nível que funciona junto com o filtro por tema.
- **Na Nova rodada:** em **Qual nível de dificuldade?**, toque num nível para jogar só com ele. Para juntar níveis (ex.: Fácil e Médio), ligue **Escolher mais de um nível**. Dá para combinar com os temas, por exemplo Matemática + Difícil.
- **No jogo:** o nível aparece em cima da pergunta. No resultado, a parte **Por nível** mostra os acertos de cada nível, quando a rodada mistura níveis.
- **Exemplos:** as 206 perguntas de exemplo vêm com nível: 71 fáceis, 77 médias e 58 difíceis.

### Perguntas novas que chegam com o app

Quando uma atualização traz um pacote de perguntas, os aparelhos que já têm perguntas salvas mostram um convite na tela inicial. Os pacotes de agora são:

- **Copa do Mundo:** 21 perguntas sobre a história das Copas, da criação da FIFA à Copa feminina.
- **Quiz literário:** 45 perguntas das sagas Harry Potter, Percy Jackson e O Senhor dos Anéis (15 de cada, com os nomes das edições brasileiras). Para jogar o quiz literário inteiro, ligue **Escolher mais de um tema** em **Quais temas?** e marque as três sagas.
- **Clássicos da literatura:** 50 perguntas em dois temas.
  - **Clássicos infantis** (20): Peter Pan, Cinderela, A Pequena Sereia e Branca de Neve. Só entram detalhes que são iguais no livro original e nas versões mais conhecidas, ou a pergunta diz de qual versão está falando.
  - **Clássicos brasileiros** (30): do Sítio do Picapau Amarelo, O Menino Maluquinho e Meu Pé de Laranja Lima até Dom Casmurro, Memórias Póstumas de Brás Cubas, O Alienista, Iracema, O Guarani, Macunaíma, Vidas Secas, O Cortiço, Capitães da Areia, A Hora da Estrela, Grande Sertão: Veredas, O Quinze, Os Sertões, Triste Fim de Policarpo Quaresma e poemas de Gonçalves Dias, Castro Alves e Drummond.
- **Inglês:** 50 perguntas em inglês sobre animais de estimação e outros bichos (17 fáceis, 17 médias e 16 difíceis). Vão dos sons e filhotes dos animais (*meow*, *puppy*) até grupos de animais (*a pride of lions*), palavras como *nocturnal* e *herbivore* e plurais irregulares (*mice*, *sheep*).

No convite:

- **Adicionar** junta as perguntas novas às que já existem, sem apagar nem mudar nenhuma. Se você já tem um tema com o mesmo nome escrito de outro jeito (por exemplo, "ingles", sem acento), as perguntas novas entram nesse tema.
- **Agora não** esconde o convite. O pacote continua disponível em **Minhas perguntas → Adicionar as perguntas de...**.

Aparelhos novos já começam com todas as perguntas de exemplo.

### Rodadas: jogar com só algumas perguntas

Ao tocar em **Começar**, aparece a tela **Nova rodada**:

- **Quais temas?** Todos, ou toque num tema para jogar só com ele (ex.: só Matemática). Para juntar temas (ex.: Ciências e Geografia), ligue **Escolher mais de um tema** e marque os que quiser.
- **Qual nível de dificuldade?** Todos, ou toque em Fácil, Médio ou Difícil para jogar só com ele. Para juntar níveis, ligue **Escolher mais de um nível**.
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

### Site para outras pessoas

O Quiz é publicado como site a partir deste repositório. A cada mudança no app, o workflow **Publicar site** atualiza o site sozinho em cerca de 1 minuto.

- **Endereço:** `https://evelinelima.github.io/QuizApp/`. Abre no navegador do celular, do computador e da TV.
- **Instalar:** no Chrome ou no Edge, o botão **Instalar** da tela inicial coloca o Quiz como aplicativo, com ícone na tela do celular ou no menu Iniciar do Windows. Depois de instalado, funciona sem internet.
- **Perguntas:** cada pessoa cadastra as próprias, guardadas no aparelho dela. Para passar perguntas para alguém, use **Exportar** e **Importar**.

Para funcionar, o repositório precisa ser **público**, e o Pages precisa estar ativado em **Settings → Pages → Source: GitHub Actions**. Em repositório público, a chave de teste do APK também fica visível (veja "Atualizar o app sem perder as perguntas").
