/*
 * Regras do quiz: as partes que você pode personalizar.
 *
 * Este arquivo é carregado antes do app.js, que chama as funções abaixo.
 * Use JavaScript "clássico" (var, function), sem recursos muito novos,
 * para continuar funcionando em TVs e painéis com navegador antigo.
 */

/**
 * Devolve uma cópia da lista em ordem aleatória (algoritmo de Fisher-Yates).
 * Já está pronta: o app usa para sortear a ordem das perguntas,
 * e você pode usar dentro das suas funções.
 */
function embaralhar(lista) {
  var copia = lista.slice();
  for (var i = copia.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

/**
 * Prepara uma pergunta antes de ela aparecer na tela, por exemplo
 * embaralhando a ordem das 4 alternativas.
 *
 * Recebe:  { texto: "...", alternativas: ["...", "...", "...", "..."], correta: 0 a 3 }
 * Devolve: uma pergunta no mesmo formato.
 *
 * IMPORTANTE: se a ordem das alternativas mudar, "correta" precisa apontar
 * para a nova posição da resposta certa. O app confere isso: se a alternativa
 * marcada como correta mudar de texto, ele ignora o embaralhamento e usa a
 * ordem original (e avisa no console do navegador).
 */
function embaralharAlternativas(pergunta) {
  // TODO: implemente aqui (5 a 10 linhas). Por enquanto mantém a ordem original.
  return pergunta;
}

/**
 * Regras extras para aceitar uma pergunta escrita no editor.
 *
 * O app já recusa pergunta ou alternativa em branco e exige marcar a correta.
 * Aqui entram as suas regras, por exemplo: alternativas repetidas
 * ("8" e "8"), ou textos longos demais para caber bem no botão.
 *
 * Devolva null se a pergunta pode ser salva, ou o texto do erro para mostrar na tela.
 */
function validarPergunta(texto, alternativas, correta) {
  // TODO: suas regras aqui (5 a 10 linhas). Por enquanto aceita tudo.
  return null;
}
