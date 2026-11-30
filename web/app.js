/*
 * Quiz: perguntas com 4 alternativas.
 *
 * Roda em qualquer navegador (celular, Windows, TV interativa) e dentro do app Android.
 * Escrito em JavaScript "clássico" (sem ?., ??, etc.) para funcionar também em TVs
 * e painéis de sala de aula com navegador desatualizado.
 *
 * Telas: inicio → jogo → resultado, e inicio → perguntas → editor.
 */
(function () {
  'use strict';

  var LETRAS = ['A', 'B', 'C', 'D'];
  var CHAVE_DADOS = 'quiz.dados.v1';
  var CHAVE_AJUSTES = 'quiz.ajustes.v1';
  var NO_ANDROID = typeof window.AndroidQuiz !== 'undefined';
  var NA_PREVIA = window.QUIZ_PREVIA === true;
  var ELOGIOS = ['Mandou bem!', 'Isso mesmo!', 'Acertou!', 'Muito bem!', 'Certinho!'];

  // 40 perguntas de exemplo (Matemática, Ciências, Geografia, História, Português e Artes).
  var EXEMPLOS = [
    { texto: 'Qual é a capital do Brasil?', alternativas: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], correta: 2 },
    { texto: 'Quantos planetas existem no Sistema Solar?', alternativas: ['7', '8', '9', '10'], correta: 1 },
    { texto: 'Quem pintou a Mona Lisa?', alternativas: ['Michelangelo', 'Van Gogh', 'Picasso', 'Leonardo da Vinci'], correta: 3 },
    { texto: 'Qual é o maior oceano do planeta?', alternativas: ['Pacífico', 'Atlântico', 'Índico', 'Ártico'], correta: 0 },
    { texto: 'Qual é a fórmula química da água?', alternativas: ['CO2', 'H2O', 'O2', 'NaCl'], correta: 1 },
    { texto: 'Quantos lados tem um hexágono?', alternativas: ['4', '5', '8', '6'], correta: 3 },
    { texto: 'Qual destas palavras é um verbo?', alternativas: ['Bonito', 'Mesa', 'Correr', 'Rápido'], correta: 2 },
    { texto: 'Qual é o resultado de 7 × 8?', alternativas: ['56', '54', '58', '64'], correta: 0 },
    { texto: 'Quanto é a metade de 50?', alternativas: ['20', '30', '25', '15'], correta: 2 },
    { texto: 'Qual destes números é primo?', alternativas: ['4', '7', '9', '15'], correta: 1 },
    { texto: 'Quantos minutos tem uma hora?', alternativas: ['60', '30', '100', '120'], correta: 0 },
    { texto: 'Quanto é 15 + 27?', alternativas: ['32', '41', '52', '42'], correta: 3 },
    { texto: 'Quantos centímetros tem um metro?', alternativas: ['10', '100', '1000', '50'], correta: 1 },
    { texto: 'Qual é o dobro de 12?', alternativas: ['14', '22', '24', '36'], correta: 2 },
    { texto: 'Qual é o maior planeta do Sistema Solar?', alternativas: ['Júpiter', 'Terra', 'Saturno', 'Netuno'], correta: 0 },
    { texto: 'Qual gás as plantas liberam na fotossíntese?', alternativas: ['Gás carbônico', 'Nitrogênio', 'Hélio', 'Oxigênio'], correta: 3 },
    { texto: 'Qual órgão bombeia o sangue pelo corpo?', alternativas: ['Pulmão', 'Coração', 'Fígado', 'Estômago'], correta: 1 },
    { texto: 'Em que estado físico está a água no gelo?', alternativas: ['Líquido', 'Gasoso', 'Sólido', 'Plasma'], correta: 2 },
    { texto: 'Quantos ossos tem o corpo humano adulto?', alternativas: ['206', '106', '306', '156'], correta: 0 },
    { texto: 'Qual destes animais é um mamífero?', alternativas: ['Tubarão', 'Pinguim', 'Jacaré', 'Baleia'], correta: 3 },
    { texto: 'Qual é a estrela mais próxima da Terra?', alternativas: ['Sirius', 'O Sol', 'Alfa Centauri', 'Estrela Polar'], correta: 1 },
    { texto: 'Qual é o maior país da América do Sul?', alternativas: ['Argentina', 'Peru', 'Brasil', 'Colômbia'], correta: 2 },
    { texto: 'Qual é o rio com mais água do mundo?', alternativas: ['Amazonas', 'Nilo', 'Mississippi', 'São Francisco'], correta: 0 },
    { texto: 'Em qual região do Brasil fica a Bahia?', alternativas: ['Norte', 'Sudeste', 'Sul', 'Nordeste'], correta: 3 },
    { texto: 'Qual é a capital de Portugal?', alternativas: ['Porto', 'Lisboa', 'Madri', 'Coimbra'], correta: 1 },
    { texto: 'Em que continente fica o Quênia?', alternativas: ['Ásia', 'Europa', 'África', 'Oceania'], correta: 2 },
    { texto: 'Qual é a capital de Minas Gerais?', alternativas: ['Belo Horizonte', 'Uberlândia', 'Ouro Preto', 'Juiz de Fora'], correta: 0 },
    { texto: 'Qual é o ponto mais alto do Brasil?', alternativas: ['Pico da Bandeira', 'Monte Roraima', 'Pico Paraná', 'Pico da Neblina'], correta: 3 },
    { texto: 'Em que ano o Brasil declarou sua independência?', alternativas: ['1500', '1822', '1889', '1888'], correta: 1 },
    { texto: 'Quem proclamou a independência do Brasil?', alternativas: ['Tiradentes', 'Dom Pedro II', 'Dom Pedro I', 'Deodoro da Fonseca'], correta: 2 },
    { texto: 'Em que ano a Lei Áurea aboliu a escravidão no Brasil?', alternativas: ['1888', '1822', '1889', '1850'], correta: 0 },
    { texto: 'Que povo construiu as pirâmides de Gizé?', alternativas: ['Romanos', 'Gregos', 'Maias', 'Egípcios'], correta: 3 },
    { texto: 'Quem foi o primeiro presidente do Brasil?', alternativas: ['Getúlio Vargas', 'Deodoro da Fonseca', 'Floriano Peixoto', 'Juscelino Kubitschek'], correta: 1 },
    { texto: 'Qual é o plural de "pão"?', alternativas: ['Pãos', 'Pões', 'Pães', 'Pãoes'], correta: 2 },
    { texto: 'Qual é o contrário de "alegre"?', alternativas: ['Triste', 'Feliz', 'Contente', 'Animado'], correta: 0 },
    { texto: 'Quantas sílabas tem a palavra "borboleta"?', alternativas: ['2', '3', '5', '4'], correta: 3 },
    { texto: 'Qual destas palavras está escrita corretamente?', alternativas: ['Excessão', 'Exceção', 'Exseção', 'Ecessão'], correta: 1 },
    { texto: 'Qual palavra quer dizer o mesmo que "veloz"?', alternativas: ['Lento', 'Pesado', 'Rápido', 'Calmo'], correta: 2 },
    { texto: 'Quantas cores tem o arco-íris, tradicionalmente?', alternativas: ['7', '5', '6', '8'], correta: 0 },
    { texto: 'Qual instrumento musical tem teclas brancas e pretas?', alternativas: ['Violão', 'Flauta', 'Bateria', 'Piano'], correta: 3 }
  ];

  // ======================= Utilidades =======================

  function novoId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function sortear(lista) { return lista[Math.floor(Math.random() * lista.length)]; }
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }

  function embaralharLista(lista) {
    return typeof window.embaralhar === 'function' ? window.embaralhar(lista) : lista.slice();
  }

  function slug(texto) {
    var s = String(texto || '');
    if (s.normalize) s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    s = s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
    return s || 'perguntas';
  }

  function perguntaValida(p) {
    return !!p && typeof p.texto === 'string' && p.texto.trim() !== '' &&
      Array.isArray(p.alternativas) && p.alternativas.length === 4 &&
      p.alternativas.every(function (a) { return typeof a === 'string'; }) &&
      typeof p.correta === 'number' && p.correta % 1 === 0 && p.correta >= 0 && p.correta <= 3;
  }

  function normalizar(p) {
    return { id: p.id || novoId(), texto: p.texto, alternativas: p.alternativas.slice(), correta: p.correta };
  }

  // ======================= Armazenamento =======================

  function ler(chave) {
    try { var s = window.localStorage.getItem(chave); return s ? JSON.parse(s) : null; } catch (e) { return null; }
  }
  function gravar(chave, valor) {
    try { window.localStorage.setItem(chave, JSON.stringify(valor)); return true; } catch (e) { return false; }
  }

  function exemplos() { return EXEMPLOS.map(normalizar); }

  function idsDeTexto(lista) {
    return Array.isArray(lista) ? lista.filter(function (x) { return typeof x === 'string'; }) : [];
  }

  // Como a rodada é montada: quantas perguntas (0 = todas), sorteadas ou escolhidas,
  // quais foram escolhidas e quais já saíram no sorteio atual.
  function lerRodada(r) {
    r = r || {};
    return {
      quantidade: [0, 5, 10, 15, 20].indexOf(r.quantidade) >= 0 ? r.quantidade : 10,
      modo: r.modo === 'escolher' ? 'escolher' : 'sortear',
      escolhidas: idsDeTexto(r.escolhidas),
      usadas: idsDeTexto(r.usadas)
    };
  }

  function carregarDados() {
    var d = ler(CHAVE_DADOS);
    if (d && Array.isArray(d.perguntas)) {
      return {
        titulo: typeof d.titulo === 'string' && d.titulo.trim() ? d.titulo : 'Quiz',
        sortear: d.sortear !== false,
        perguntas: d.perguntas.filter(perguntaValida).map(normalizar),
        rodada: lerRodada(d.rodada)
      };
    }
    return { titulo: 'Quiz', sortear: true, perguntas: exemplos(), rodada: lerRodada() };
  }

  function salvarDados() {
    if (!gravar(CHAVE_DADOS, estado.dados)) aviso('Não foi possível salvar neste navegador.');
  }

  function carregarAjustes() {
    var a = ler(CHAVE_AJUSTES) || {};
    return {
      tema: a.tema === 'claro' || a.tema === 'escuro' ? a.tema : 'auto',
      escala: a.escala === 1.15 || a.escala === 1.3 ? a.escala : 1,
      som: a.som !== false
    };
  }
  function salvarAjustes() { gravar(CHAVE_AJUSTES, estado.ajustes); }

  function aplicarAjustes(inicial) {
    var raiz = document.documentElement;
    if (estado.ajustes.tema === 'claro') raiz.setAttribute('data-theme', 'light');
    else if (estado.ajustes.tema === 'escuro') raiz.setAttribute('data-theme', 'dark');
    else if (!inicial) raiz.removeAttribute('data-theme');
    raiz.style.setProperty('--escala', String(estado.ajustes.escala));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var cor = getComputedStyle(raiz).getPropertyValue('--papel').trim();
      if (cor) meta.setAttribute('content', cor);
    }
  }

  // ======================= Estado =======================

  var estado = {
    tela: 'inicio',
    dados: carregarDados(),
    ajustes: carregarAjustes(),
    jogo: null,      // { rodada, indice, respostas, acertos, elogio, animarPergunta, sorteio }
    editor: null,    // { indice, texto, alternativas, correta, original, erro, focoErro }
    destacar: null,  // índice do cartão para destacar ao voltar para a lista
    focoDepois: null // seletor do elemento que recebe o foco depois de redesenhar a tela
  };

  // ======================= Construção de elementos =======================

  function h(tag, props) {
    var el = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'value') el.value = v;
        else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) anexar(el, arguments[i]);
    return el;
  }

  function anexar(el, filho) {
    if (filho === null || filho === undefined || filho === false) return;
    if (Array.isArray(filho)) { filho.forEach(function (f) { anexar(el, f); }); return; }
    if (typeof filho === 'string' || typeof filho === 'number') filho = document.createTextNode(String(filho));
    el.appendChild(filho);
  }

  var ICONES = {
    play: '<path d="M8 5.6v12.8a1 1 0 0 0 1.53.85l10.2-6.4a1 1 0 0 0 0-1.7L9.53 4.75A1 1 0 0 0 8 5.6z" fill="currentColor" stroke="none"/>',
    lista: '<path d="M9.5 6h10.5M9.5 12h10.5M9.5 18h10.5"/><circle cx="4.8" cy="6" r="1.4"/><circle cx="4.8" cy="12" r="1.4"/><circle cx="4.8" cy="18" r="1.4"/>',
    ajustes: '<path d="M4 7h9M18 7h2M4 17h3M12 17h8"/><circle cx="15.5" cy="7" r="2.4"/><circle cx="9.5" cy="17" r="2.4"/>',
    telaCheia: '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
    sairTelaCheia: '<path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4"/>',
    voltar: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    fechar: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    lapis: '<path d="M4 20h4L19 9a2.83 2.83 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    lixeira: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
    certo: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    errado: '<path d="M7 7l10 10M17 7L7 17"/>',
    proxima: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    importar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    exportar: '<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>',
    repetir: '<path d="M4 12a8 8 0 0 1 13.66-5.66L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.66 5.66L4 15.3M4 20v-4.7h4.7"/>',
    casa: '<path d="M4 11l8-7 8 7M6.5 9.5V20h11V9.5"/>',
    dado: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.7" cy="8.7" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.3" cy="8.7" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.7" cy="15.3" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.3" cy="15.3" r="1.3" fill="currentColor" stroke="none"/>',
    marcar: '<rect x="3.5" y="4" width="7" height="7" rx="1.8"/><path d="M5.4 7.6l1.3 1.3 2.3-2.5"/><rect x="3.5" y="13" width="7" height="7" rx="1.8"/><path d="M14 7.5h6.5M14 16.5h6.5"/>'
  };

  function icone(nome, depois) {
    var span = document.createElement('span');
    span.className = 'ic' + (depois ? ' ic-depois' : '');
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONES[nome] + '</svg>';
    return span;
  }

  function botao(texto, classe, aoClicar, extra) {
    var props = { class: 'btn ' + classe, type: 'button', onclick: aoClicar };
    if (extra) Object.keys(extra).forEach(function (k) { props[k] = extra[k]; });
    var filhos = [];
    if (props.icone) { filhos.push(icone(props.icone)); delete props.icone; }
    filhos.push(texto);
    if (props.iconeDepois) { filhos.push(icone(props.iconeDepois, true)); delete props.iconeDepois; }
    return h('button', props, filhos);
  }

  function marcaBolinhas(marcada) {
    return h('div', { class: 'marca-bolinhas', 'aria-hidden': 'true' }, LETRAS.map(function (l, i) {
      return h('span', { class: 'bol bol-' + l.toLowerCase() + (i === marcada ? ' marcada' : ''), style: 'animation-delay:' + (i * 90) + 'ms' }, h('span', { text: l }));
    }));
  }

  // ======================= Renderização =======================

  var app = document.getElementById('app');
  var telaAnterior = null;
  var TELAS = { inicio: telaInicio, rodada: telaRodada, jogo: telaJogo, resultado: telaResultado, perguntas: telaPerguntas, editor: telaEditor };

  function mostrar(tela) {
    estado.tela = tela;
    renderizar();
    if (tela !== 'inicio') armarHistorico();
  }

  function renderizar() {
    var trocouTela = estado.tela !== telaAnterior;
    var nova = TELAS[estado.tela]();
    if (trocouTela) nova.classList.add('entrando');
    telaAnterior = estado.tela;
    app.textContent = '';
    app.appendChild(nova);
    document.documentElement.setAttribute('data-tela', estado.tela);
    if (!NA_PREVIA) document.title = estado.dados.titulo || 'Quiz';
    if (trocouTela) window.scrollTo(0, 0);
    depoisDeRenderizar(nova);
  }

  // Redesenha a tela atual e devolve o foco a um elemento (ex.: o botão que acabou de ser tocado).
  function renderizarFocando(seletor) {
    estado.focoDepois = seletor;
    renderizar();
  }

  function depoisDeRenderizar(raiz) {
    if (estado.focoDepois) {
      var marcado = raiz.querySelector(estado.focoDepois);
      estado.focoDepois = null;
      if (marcado) { focar(marcado, true); return; }
    }
    if (estado.tela === 'resultado') animarAnel(raiz);
    if (estado.tela === 'perguntas' && estado.destacar !== null) {
      var cartao = raiz.querySelectorAll('.cartao')[estado.destacar];
      estado.destacar = null;
      if (cartao) {
        cartao.classList.add('destaque');
        try { cartao.scrollIntoView({ block: 'center' }); } catch (e) { cartao.scrollIntoView(); }
        var editar = cartao.querySelector('button');
        if (editar) { focar(editar, true); return; }
      }
    }
    if (estado.tela === 'editor' && estado.editor.focoErro) {
      var campo = raiz.querySelector(estado.editor.focoErro);
      estado.editor.focoErro = null;
      if (campo) { focar(campo); return; }
    }
    var alvo = raiz.querySelector('[data-foco]');
    if (alvo) focar(alvo, true);
  }

  function focar(el, semRolar) {
    if (!el) return;
    try { el.focus({ preventScroll: !!semRolar }); } catch (e) { el.focus(); }
  }

  // ======================= Tela: Início =======================

  function telaInicio() {
    var n = estado.dados.perguntas.length;
    return h('main', { class: 'tela tela-inicio' },
      barraTopo(),
      h('div', { class: 'inicio-centro' },
        marcaBolinhas(2),
        h('h1', { class: 'titulo-quiz', text: estado.dados.titulo || 'Quiz' }),
        h('p', { class: 'subtitulo', text: resumoInicio() }),
        h('div', { class: 'inicio-botoes' },
          botao('Começar', 'btn-primario btn-grande', function () { mostrar('rodada'); }, { icone: 'play', disabled: n === 0, 'data-foco': n > 0 }),
          botao('Minhas perguntas', 'btn-secundario', function () { mostrar('perguntas'); }, { icone: 'lista', 'data-foco': n === 0 })
        )
      ),
      h('p', { class: 'dica-rodape', text: 'Funciona com toque, mouse, teclado e controle remoto.' })
    );
  }

  function barraTopo() {
    return h('div', { class: 'barra-topo' },
      h('div', { class: 'logo-mini', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')),
      h('div', { class: 'barra-acoes' },
        podeTelaCheia() ? botaoTelaCheia() : null,
        h('button', { class: 'icone-btn', type: 'button', 'aria-label': 'Ajustes', title: 'Ajustes', onclick: abrirAjustes }, icone('ajustes'))
      )
    );
  }

  // ---- Tela cheia (útil no Windows e na TV) ----

  function podeTelaCheia() {
    return !NO_ANDROID && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  }
  function emTelaCheia() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function botaoTelaCheia() {
    var cheia = emTelaCheia();
    return h('button', { id: 'btn-tela-cheia', class: 'icone-btn', type: 'button', 'aria-label': cheia ? 'Sair da tela cheia' : 'Tela cheia', title: cheia ? 'Sair da tela cheia' : 'Tela cheia', onclick: alternarTelaCheia }, icone(cheia ? 'sairTelaCheia' : 'telaCheia'));
  }
  function alternarTelaCheia() {
    var falhou = function () { aviso('Este navegador não permitiu a tela cheia.'); };
    try {
      var r;
      if (emTelaCheia()) r = (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else {
        var el = document.documentElement;
        r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      }
      if (r && typeof r.catch === 'function') r.catch(falhou);
    } catch (e) { falhou(); }
  }
  function aoMudarTelaCheia() {
    var antigo = document.getElementById('btn-tela-cheia');
    if (!antigo) return;
    var tinhaFoco = document.activeElement === antigo;
    var novo = botaoTelaCheia();
    antigo.parentNode.replaceChild(novo, antigo);
    if (tinhaFoco) focar(novo, true);
  }
  document.addEventListener('fullscreenchange', aoMudarTelaCheia);
  document.addEventListener('webkitfullscreenchange', aoMudarTelaCheia);

  // ======================= Tela: Nova rodada =======================
  // Antes de jogar: quantas perguntas (ex.: 10 de 40) e se o app sorteia ou você escolhe.

  var QUANTIDADES = [5, 10, 15, 20];

  function idsExistentes() { return estado.dados.perguntas.map(function (p) { return p.id; }); }
  function soExistentes(ids) {
    var existentes = idsExistentes();
    return ids.filter(function (id) { return existentes.indexOf(id) >= 0; });
  }

  // Quantas perguntas a rodada terá de fato (nunca mais do que as cadastradas).
  function quantidadeEfetiva() {
    var total = estado.dados.perguntas.length;
    var q = estado.dados.rodada.quantidade;
    return q === 0 ? total : Math.min(q, total);
  }

  function resumoInicio() {
    var n = estado.dados.perguntas.length;
    var r = estado.dados.rodada;
    if (n === 0) return 'Nenhuma pergunta cadastrada ainda';
    var base = plural(n, 'pergunta', 'perguntas') + ' · ';
    if (r.modo === 'escolher') {
      var k = soExistentes(r.escolhidas).length;
      return base + (k ? plural(k, 'escolhida', 'escolhidas') + ' para a rodada' : 'escolha as da rodada');
    }
    var q = quantidadeEfetiva();
    return base + (q >= n ? 'rodada com todas' : 'rodadas de ' + q + ' sorteadas');
  }

  function telaRodada() {
    var d = estado.dados, r = d.rodada, total = d.perguntas.length;
    var limite = quantidadeEfetiva();
    var todas = limite >= total;
    var escolher = r.modo === 'escolher';
    var escolhidas = soExistentes(r.escolhidas);
    var cheia = escolhidas.length >= limite;

    function ficha(texto, valor) {
      var marcada = valor === 0 ? (r.quantidade === 0 || r.quantidade > total) : r.quantidade === valor;
      return h('button', {
        class: 'ficha', type: 'button', role: 'radio', 'aria-checked': String(marcada),
        disabled: valor > total, 'data-ficha': String(valor),
        onclick: function () { mudarQuantidade(valor); }
      }, texto);
    }

    function cartaoModo(valor, nomeIcone, titulo, descricao) {
      var marcado = r.modo === valor;
      return h('button', {
        class: 'modo' + (marcado ? ' marcado' : ''), type: 'button', role: 'radio', 'aria-checked': String(marcado),
        'data-modo-rodada': valor, onclick: function () { mudarModo(valor); }
      },
        h('span', { class: 'modo-icone' }, icone(nomeIcone)),
        h('span', { class: 'modo-texto' }, h('strong', { text: titulo }), h('span', { text: descricao })),
        h('span', { class: 'modo-marca', 'aria-hidden': 'true' }, marcado ? icone('certo') : null)
      );
    }

    // Quantas perguntas já saíram no sorteio (elas só voltam depois que todas saírem)
    var monte = null;
    if (!escolher && !todas) {
      var jaSairam = soExistentes(r.usadas).length;
      var textoMonte = jaSairam === 0 ? 'Nenhuma pergunta saiu ainda neste sorteio.'
        : jaSairam >= total ? 'Todas as perguntas já saíram. A próxima rodada começa um sorteio novo.'
        : 'Já saíram ' + jaSairam + ' de ' + total + ' perguntas. As próximas rodadas usam as que faltam.';
      monte = h('div', { class: 'monte' },
        h('p', { text: textoMonte }),
        jaSairam > 0 ? botao('Recomeçar o sorteio', 'btn-texto', recomecarSorteio, { icone: 'repetir' }) : null
      );
    }

    var blocoLista = null;
    if (escolher) {
      blocoLista = h('section', { class: 'bloco', 'aria-label': 'Perguntas da rodada' },
        h('div', { class: 'barra-lista' },
          h('h2', { class: 'titulo-bloco', text: todas ? 'Marque as perguntas da rodada' : 'Marque até ' + limite + ' perguntas' }),
          h('div', { class: 'acoes-escolha' },
            botao('Completar sorteando', 'btn-texto', completarSorteando, { icone: 'dado', disabled: cheia }),
            botao('Limpar', 'btn-texto', limparEscolha, { icone: 'fechar', disabled: escolhidas.length === 0 })
          )
        ),
        h('div', { class: 'lista-escolha' }, d.perguntas.map(function (p, i) {
          var marcada = escolhidas.indexOf(p.id) >= 0;
          return h('button', {
            class: 'item-escolha' + (marcada ? ' marcada' : cheia ? ' bloqueada' : ''),
            type: 'button', role: 'checkbox', 'aria-checked': String(marcada), 'data-id': p.id,
            'data-foco': escolhidas.length === 0 && i === 0,
            onclick: function () { alternarEscolha(p.id); }
          },
            h('span', { class: 'caixa', 'aria-hidden': 'true' }, marcada ? icone('certo') : String(i + 1)),
            h('span', { class: 'item-texto' },
              h('span', { class: 'item-pergunta', text: p.texto }),
              h('span', { class: 'item-resposta', text: 'Resposta: ' + LETRAS[p.correta] + ') ' + p.alternativas[p.correta] })
            )
          );
        }))
      );
    }

    var n = escolher ? escolhidas.length : limite;
    var resumo = escolher
      ? (n === 0 ? 'Nenhuma pergunta marcada' : todas ? plural(n, 'pergunta marcada', 'perguntas marcadas') : n + ' de ' + limite + ' marcadas')
      : (todas ? 'Todas as ' + total + ' perguntas' : plural(limite, 'pergunta sorteada', 'perguntas sorteadas'));

    return h('main', { class: 'tela tela-rodada' },
      cabecalho('Nova rodada', plural(total, 'pergunta cadastrada', 'perguntas cadastradas'), function () { mostrar('inicio'); }),
      h('section', { class: 'bloco' },
        h('h2', { class: 'titulo-bloco', text: 'Quantas perguntas?' }),
        h('div', { class: 'fichas', role: 'radiogroup', 'aria-label': 'Quantas perguntas' },
          QUANTIDADES.map(function (q) { return ficha(String(q), q); }).concat([ficha('Todas · ' + total, 0)]))
      ),
      h('section', { class: 'bloco' },
        h('h2', { class: 'titulo-bloco', text: 'Como escolher as perguntas?' }),
        h('div', { class: 'modos', role: 'radiogroup', 'aria-label': 'Como escolher as perguntas' },
          cartaoModo('sortear', 'dado', 'Sortear', todas ? 'Entram todas as ' + total + ' perguntas.' : 'O app sorteia ' + limite + ' perguntas. Elas não se repetem até saírem todas.'),
          cartaoModo('escolher', 'marcar', 'Eu escolho', 'Você marca na lista quais perguntas entram.')
        ),
        monte,
        h('div', { class: 'opcao-ordem' },
          interruptor('Misturar a ordem das perguntas', d.sortear, function (v) { d.sortear = v; salvarDados(); renderizarFocando('.interruptor'); }))
      ),
      blocoLista,
      h('div', { class: 'barra-iniciar' },
        h('div', { class: 'resumo-rodada' },
          h('strong', { text: resumo }),
          h('span', { text: d.sortear ? 'em ordem misturada' : 'na ordem da lista' })),
        botao('Começar', 'btn-primario btn-grande', iniciarJogo, { icone: 'play', disabled: n === 0, 'data-foco': n > 0 })
      )
    );
  }

  function mudarQuantidade(valor) {
    var r = estado.dados.rodada;
    r.quantidade = valor;
    var limite = quantidadeEfetiva();
    var escolhidas = soExistentes(r.escolhidas);
    if (escolhidas.length > limite) {
      r.escolhidas = escolhidas.slice(0, limite);
      if (r.modo === 'escolher') aviso('Ficaram só as ' + limite + ' primeiras marcadas');
    }
    salvarDados();
    renderizarFocando('[data-ficha="' + valor + '"]');
  }

  function mudarModo(valor) {
    estado.dados.rodada.modo = valor;
    salvarDados();
    renderizarFocando('[data-modo-rodada="' + valor + '"]');
  }

  function alternarEscolha(id) {
    var r = estado.dados.rodada;
    var escolhidas = soExistentes(r.escolhidas);
    var pos = escolhidas.indexOf(id);
    if (pos >= 0) {
      escolhidas.splice(pos, 1);
    } else if (escolhidas.length >= quantidadeEfetiva()) {
      aviso('Já são ' + quantidadeEfetiva() + '. Desmarque uma para trocar.');
      return;
    } else {
      escolhidas.push(id);
    }
    r.escolhidas = escolhidas;
    salvarDados();
    renderizarFocando('[data-id="' + id + '"]');
  }

  function completarSorteando() {
    var r = estado.dados.rodada;
    var escolhidas = soExistentes(r.escolhidas);
    var faltam = quantidadeEfetiva() - escolhidas.length;
    var resto = embaralharLista(estado.dados.perguntas.filter(function (p) { return escolhidas.indexOf(p.id) < 0; }));
    var novas = resto.slice(0, Math.max(0, faltam)).map(function (p) { return p.id; });
    r.escolhidas = escolhidas.concat(novas);
    salvarDados();
    aviso(plural(novas.length, 'pergunta sorteada', 'perguntas sorteadas'));
    renderizar();
  }

  function limparEscolha() {
    estado.dados.rodada.escolhidas = [];
    salvarDados();
    renderizar();
  }

  function recomecarSorteio() {
    estado.dados.rodada.usadas = [];
    salvarDados();
    aviso('Pronto: todas as perguntas podem sair de novo');
    renderizarFocando('[data-modo-rodada="sortear"]');
  }

  // Sorteio "sem repetir", como tirar cartas de um baralho: só sorteia entre as perguntas
  // que ainda não saíram. Quando faltam menos do que o necessário, entram as que faltam,
  // completa com as outras e começa um sorteio novo.
  function sortearDoMonte(todas, quantidade) {
    var r = estado.dados.rodada;
    r.usadas = soExistentes(r.usadas);
    var naoSairam = embaralharLista(todas.filter(function (p) { return r.usadas.indexOf(p.id) < 0; }));
    if (naoSairam.length >= quantidade) return naoSairam.slice(0, quantidade);
    var jaSairam = embaralharLista(todas.filter(function (p) { return r.usadas.indexOf(p.id) >= 0; }));
    r.usadas = [];
    salvarDados();
    return naoSairam.concat(jaSairam.slice(0, quantidade - naoSairam.length));
  }

  // A pergunta só conta como "já saiu" quando é respondida (sair no meio não gasta perguntas).
  function marcarComoSaiu(id) {
    var r = estado.dados.rodada;
    if (id && r.usadas.indexOf(id) < 0) {
      r.usadas.push(id);
      salvarDados();
    }
  }

  // ======================= Tela: Jogo =======================

  function iniciarJogo() {
    var d = estado.dados, r = d.rodada, todas = d.perguntas;
    if (!todas.length) return;
    var limite = quantidadeEfetiva();
    var sorteio = false, lista;

    if (r.modo === 'escolher') {
      var ids = soExistentes(r.escolhidas);
      lista = todas.filter(function (p) { return ids.indexOf(p.id) >= 0; });
      if (!lista.length) { mostrar('rodada'); return; }
    } else if (limite >= todas.length) {
      lista = todas.slice();
    } else {
      lista = sortearDoMonte(todas, limite);
      sorteio = true;
      // sem "misturar a ordem": as sorteadas aparecem na ordem da lista
      if (!d.sortear) lista.sort(function (a, b) { return todas.indexOf(a) - todas.indexOf(b); });
    }
    if (d.sortear) lista = embaralharLista(lista);

    estado.jogo = { rodada: lista.map(prepararPergunta), indice: 0, respostas: [], acertos: 0, elogio: '', animarPergunta: false, sorteio: sorteio };
    mostrar('jogo');
  }

  // Chama embaralharAlternativas (regras.js) e confere se a resposta certa continua certa.
  function prepararPergunta(p) {
    var original = { id: p.id, texto: p.texto, alternativas: p.alternativas.slice(), correta: p.correta };
    try {
      if (typeof window.embaralharAlternativas === 'function') {
        var r = window.embaralharAlternativas({ texto: p.texto, alternativas: p.alternativas.slice(), correta: p.correta });
        if (perguntaValida(r) && r.alternativas[r.correta] === p.alternativas[p.correta]) {
          return { id: p.id, texto: r.texto, alternativas: r.alternativas.slice(), correta: r.correta };
        }
        console.warn('embaralharAlternativas: a resposta certa mudou de texto. Usando a ordem original.', p.texto);
      }
    } catch (e) { console.warn('embaralharAlternativas falhou:', e); }
    return original;
  }

  function telaJogo() {
    var j = estado.jogo;
    var p = j.rodada[j.indice];
    var resposta = j.respostas[j.indice];
    var respondeu = resposta !== undefined;
    var ultima = j.indice === j.rodada.length - 1;
    var tamanho = p.texto.length > 140 ? ' longo' : p.texto.length > 70 ? ' medio' : '';
    var animar = j.animarPergunta ? ' entrando' : '';
    j.animarPergunta = false;

    var pontos = h('div', { class: 'pontos' + (j.rodada.length > 30 ? ' muitos' : ''), 'aria-hidden': 'true' }, j.rodada.map(function (q, i) {
      var r = j.respostas[i];
      var cls = 'ponto';
      if (r !== undefined) cls += r === q.correta ? ' certo' : ' errado';
      if (i === j.indice) cls += ' atual';
      return h('span', { class: cls });
    }));

    var topo = h('div', { class: 'jogo-topo' },
      h('button', { class: 'icone-btn', type: 'button', 'aria-label': 'Sair do quiz', title: 'Sair do quiz', onclick: confirmarSaida }, icone('fechar')),
      h('div', { class: 'progresso' },
        h('div', { class: 'progresso-texto', text: 'Pergunta ' + (j.indice + 1) + ' de ' + j.rodada.length }),
        pontos
      ),
      h('div', { class: 'placar', title: 'Acertos' },
        h('span', { class: 'placar-bolinha' }, icone('certo')),
        h('span', { text: String(j.acertos) }),
        h('span', { class: 'vh', text: ' ' + (j.acertos === 1 ? 'acerto' : 'acertos') })
      )
    );

    var alternativas = h('div', { class: 'alternativas' + (respondeu ? ' respondido' : '') + animar, role: 'group', 'aria-label': 'Alternativas' },
      p.alternativas.map(function (texto, i) {
        var cls = 'alt', selo = null, marca = LETRAS[i];
        if (respondeu) {
          if (i === p.correta) { cls += ' certa'; selo = i === resposta ? 'Sua resposta' : 'Correta'; marca = icone('certo'); }
          else if (i === resposta) { cls += ' errada'; selo = 'Sua resposta'; marca = icone('errado'); }
          else cls += ' apagada';
        }
        return h('button', {
          class: cls, type: 'button', 'data-letra': LETRAS[i],
          'aria-disabled': respondeu ? 'true' : null,
          'data-foco': !respondeu && i === 0,
          onclick: function () { responder(i); }
        },
          h('span', { class: 'bolinha' }, marca),
          h('span', { class: 'vh', text: 'Alternativa ' + LETRAS[i] + ': ' }),
          h('span', { class: 'alt-texto', text: texto }),
          selo ? h('span', { class: 'selo', text: selo }) : null
        );
      })
    );

    var rodape;
    if (respondeu) {
      var acertou = resposta === p.correta;
      rodape = h('div', { class: 'rodape-jogo' },
        h('div', { class: 'feedback ' + (acertou ? 'acertou' : 'errou') },
          h('span', { class: 'icone-feedback' }, icone(acertou ? 'certo' : 'errado')),
          h('div', null,
            h('strong', { text: acertou ? j.elogio : 'Quase!' }),
            acertou ? null : h('small', { text: 'A resposta certa é ' + LETRAS[p.correta] + ') ' + p.alternativas[p.correta] })
          )
        ),
        botao(ultima ? 'Ver resultado' : 'Próxima', 'btn-primario btn-grande', proximaPergunta, { iconeDepois: 'proxima', 'data-foco': true })
      );
    } else {
      rodape = h('div', { class: 'rodape-jogo' },
        h('p', { class: 'dica-teclas so-teclado', text: 'Escolha com as setas e OK, ou aperte 1, 2, 3, 4 (ou A, B, C, D).' })
      );
    }

    return h('main', { class: 'tela tela-jogo' },
      topo,
      h('div', { class: 'enunciado-area' + animar }, h('h1', { class: 'enunciado' + tamanho, text: p.texto })),
      alternativas,
      h('div', { class: 'feedback-area' }, rodape)
    );
  }

  function responder(i) {
    var j = estado.jogo;
    if (!j || estado.tela !== 'jogo' || j.respostas[j.indice] !== undefined) return;
    var p = j.rodada[j.indice];
    j.respostas[j.indice] = i;
    var acertou = i === p.correta;
    if (acertou) { j.acertos++; j.elogio = sortear(ELOGIOS); }
    if (j.sorteio) marcarComoSaiu(p.id);
    tocar(acertou ? 'acerto' : 'erro');
    anunciar(acertou ? j.elogio : 'Quase! A resposta certa é ' + LETRAS[p.correta] + ') ' + p.alternativas[p.correta]);
    renderizar();
  }

  function proximaPergunta() {
    var j = estado.jogo;
    if (j.indice + 1 < j.rodada.length) {
      j.indice++;
      j.animarPergunta = true;
      renderizar();
      return;
    }
    mostrar('resultado');
    tocar('fim');
    if (j.acertos / j.rodada.length >= 0.6) soltarConfete();
  }

  function confirmarSaida() {
    var j = estado.jogo;
    if (!j || j.respostas.length === 0) { mostrar('inicio'); return; }
    abrirModal({
      titulo: 'Sair do quiz?',
      texto: 'Você vai perder o progresso desta rodada.',
      botoes: [
        { texto: 'Continuar jogando', classe: 'btn-secundario', foco: true },
        { texto: 'Sair', classe: 'btn-perigo-cheio', acao: function () { estado.jogo = null; mostrar('inicio'); } }
      ]
    });
  }

  // ======================= Tela: Resultado =======================

  function mensagemResultado(acertos, total) {
    var taxa = acertos / total;
    if (acertos === total) return 'Gabaritou! Acertou todas!';
    if (taxa >= 0.7) return 'Muito bem! Mandou ver!';
    if (taxa >= 0.4) return 'Bom trabalho! Dá para ir ainda mais longe.';
    if (acertos > 0) return 'Não desanime! Que tal tentar de novo?';
    return 'Vamos tentar de novo? Você consegue!';
  }

  var CIRCUNFERENCIA = 2 * Math.PI * 52;

  function telaResultado() {
    var j = estado.jogo;
    var total = j.rodada.length;
    var pct = Math.round(j.acertos * 100 / total);

    var anel = h('div', { class: 'anel', role: 'img', 'aria-label': j.acertos + ' de ' + total + ' certas' });
    anel.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="anel-fundo" cx="60" cy="60" r="52"/>' +
      '<circle class="anel-valor" cx="60" cy="60" r="52" transform="rotate(-90 60 60)" ' +
      'stroke-dasharray="' + CIRCUNFERENCIA.toFixed(2) + '" stroke-dashoffset="' + CIRCUNFERENCIA.toFixed(2) + '" ' +
      'data-alvo="' + (CIRCUNFERENCIA * (1 - j.acertos / total)).toFixed(2) + '"/></svg>';
    anel.appendChild(h('div', { class: 'anel-numero', 'aria-hidden': 'true' },
      h('strong', { text: j.acertos + '/' + total }),
      h('span', { text: 'certas' })
    ));

    var linhas = j.rodada.map(function (q, i) {
      var r = j.respostas[i];
      var acertou = r === q.correta;
      var marcou = LETRAS[r] + ') ' + q.alternativas[r];
      return h('div', { class: 'linha-gabarito', tabindex: '0' },
        h('span', { class: 'gab-num ' + (acertou ? 'certo' : 'errado'), 'aria-label': acertou ? 'Certa' : 'Errada', text: String(i + 1) }),
        h('div', null,
          h('p', { class: 'gab-pergunta', text: q.texto }),
          h('p', { class: 'gab-resposta', text: acertou ? 'Você marcou ' + marcou : 'Você marcou ' + marcou + ' · Certa: ' + LETRAS[q.correta] + ') ' + q.alternativas[q.correta] })
        ),
        h('div', { class: 'mini-bolinhas', 'aria-hidden': 'true' }, LETRAS.map(function (l, k) {
          return h('span', { class: 'mini' + (k === q.correta ? ' certa' : k === r ? ' errada' : ''), text: l });
        }))
      );
    });

    return h('main', { class: 'tela tela-resultado' },
      h('div', { class: 'resultado-topo' },
        anel,
        h('h1', { class: 'mensagem', text: mensagemResultado(j.acertos, total) }),
        h('p', { class: 'resultado-detalhe', text: plural(j.acertos, 'acerto', 'acertos') + ' em ' + plural(total, 'pergunta', 'perguntas') + ' · ' + pct + '%' }),
        h('div', { class: 'resultado-botoes' },
          // no sorteio, "Nova rodada" já traz outras perguntas; senão repete as mesmas
          botao(j.sorteio ? 'Nova rodada' : 'Jogar de novo', 'btn-primario btn-grande', iniciarJogo, { icone: 'repetir', 'data-foco': true }),
          botao('Início', 'btn-secundario btn-grande', function () { mostrar('inicio'); }, { icone: 'casa' })
        ),
        botao('Mudar a rodada', 'btn-texto', function () { mostrar('rodada'); }, { icone: 'ajustes' })
      ),
      h('section', { class: 'gabarito', 'aria-label': 'Gabarito' },
        h('h2', { text: 'Gabarito' }),
        linhas
      )
    );
  }

  function animarAnel(raiz) {
    var valor = raiz.querySelector('.anel-valor');
    if (!valor) return;
    var alvo = valor.getAttribute('data-alvo');
    // Dois quadros: garante que o navegador desenhe o anel vazio antes de preencher.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { valor.style.strokeDashoffset = alvo; });
    });
  }

  // ======================= Tela: Minhas perguntas =======================

  function telaPerguntas() {
    var d = estado.dados;
    var n = d.perguntas.length;

    var config = h('section', { class: 'painel config-quiz', 'aria-label': 'Configurações do quiz' },
      h('div', { class: 'campo' },
        h('label', { for: 'campo-titulo', text: 'Nome do quiz' }),
        h('input', {
          id: 'campo-titulo', class: 'entrada', type: 'text', maxlength: '60', value: d.titulo,
          placeholder: 'Ex.: Revisão de Ciências, 6º ano', autocomplete: 'off',
          onchange: function (e) {
            var novo = e.target.value.trim() || 'Quiz';
            if (novo === d.titulo) return;
            d.titulo = novo; e.target.value = novo; salvarDados(); aviso('Nome do quiz salvo');
          }
        })
      )
    );

    var acoes = h('div', { class: 'acoes-lista' },
      botao('Adicionar pergunta', 'btn-primario', function () { abrirEditor(null); }, { icone: 'mais', 'data-foco': true }),
      h('div', { class: 'acoes-arquivo' },
        botao('Importar', 'btn-secundario', escolherArquivo, { icone: 'importar', title: 'Trazer perguntas de um arquivo' }),
        botao('Exportar', 'btn-secundario', exportar, { icone: 'exportar', disabled: n === 0, title: 'Salvar as perguntas num arquivo' })
      )
    );

    var conteudo = n === 0
      ? h('div', { class: 'vazio' },
          marcaBolinhas(-1),
          h('h2', { text: 'Ainda não há perguntas' }),
          h('p', { text: 'Toque em "Adicionar pergunta" para criar a primeira, ou importe um arquivo.' }))
      : h('div', { class: 'lista-perguntas' }, d.perguntas.map(cartaoPergunta));

    return h('main', { class: 'tela tela-perguntas' },
      cabecalho('Minhas perguntas', n === 0 ? 'Nenhuma pergunta ainda' : plural(n, 'pergunta', 'perguntas'), function () { mostrar('inicio'); }),
      config,
      acoes,
      conteudo,
      h('div', { class: 'rodape-lista' }, botao('Restaurar perguntas de exemplo', 'btn-texto', confirmarRestaurar))
    );
  }

  function cabecalho(titulo, subtitulo, aoVoltar) {
    return h('header', { class: 'cabecalho' },
      h('button', { class: 'icone-btn', type: 'button', 'aria-label': 'Voltar', title: 'Voltar', onclick: aoVoltar }, icone('voltar')),
      h('div', null, h('h1', { text: titulo }), subtitulo ? h('p', { text: subtitulo }) : null)
    );
  }

  function cartaoPergunta(p, i) {
    return h('article', { class: 'cartao', onclick: function (e) { if (!e.target.closest('button')) abrirEditor(i); } },
      h('h3', null, h('span', { class: 'num', text: (i + 1) + '.' }), h('span', { text: p.texto })),
      h('ul', null, p.alternativas.map(function (a, k) {
        var certa = k === p.correta;
        return h('li', { class: certa ? 'correta' : null },
          h('span', { class: 'mini' + (certa ? ' certa' : ''), 'aria-hidden': 'true', text: LETRAS[k] }),
          h('span', null, a, certa ? h('span', { class: 'vh', text: ' (correta)' }) : null)
        );
      })),
      h('div', { class: 'cartao-acoes' },
        botao('Editar', 'btn-texto', function () { abrirEditor(i); }, { icone: 'lapis', 'aria-label': 'Editar a pergunta ' + (i + 1) }),
        botao('Excluir', 'btn-texto btn-perigo', function () { confirmarExclusao(i); }, { icone: 'lixeira', 'aria-label': 'Excluir a pergunta ' + (i + 1) })
      )
    );
  }

  function interruptor(rotulo, valor, aoMudar) {
    var btn = h('button', { class: 'interruptor', type: 'button', role: 'switch', 'aria-checked': String(valor) },
      h('span', { class: 'trilho', 'aria-hidden': 'true' }),
      h('span', { text: rotulo })
    );
    btn.addEventListener('click', function () {
      var v = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', String(v));
      aoMudar(v);
    });
    return btn;
  }

  function confirmarExclusao(i) {
    var p = estado.dados.perguntas[i];
    abrirModal({
      titulo: 'Excluir pergunta?',
      texto: '"' + p.texto + '"',
      botoes: [
        { texto: 'Cancelar', classe: 'btn-secundario', foco: true },
        { texto: 'Excluir', classe: 'btn-perigo-cheio', acao: function () {
          estado.dados.perguntas.splice(i, 1);
          salvarDados();
          renderizar();
          aviso('Pergunta excluída');
        } }
      ]
    });
  }

  function confirmarRestaurar() {
    abrirModal({
      titulo: 'Restaurar exemplos?',
      texto: 'As ' + EXEMPLOS.length + ' perguntas de exemplo vão substituir as perguntas atuais. Se quiser guardar as suas, exporte antes.',
      botoes: [
        { texto: 'Cancelar', classe: 'btn-secundario', foco: true },
        { texto: 'Restaurar', classe: 'btn-perigo-cheio', acao: function () {
          estado.dados.perguntas = exemplos();
          salvarDados();
          renderizar();
          aviso('Perguntas de exemplo restauradas');
        } }
      ]
    });
  }

  // ---- Exportar / importar: levar as perguntas do computador para a TV (e vice-versa) ----

  function exportar() {
    var conteudo = JSON.stringify({
      app: 'quiz',
      versao: 1,
      titulo: estado.dados.titulo,
      perguntas: estado.dados.perguntas.map(function (p) {
        return { pergunta: p.texto, alternativas: p.alternativas, correta: p.correta };
      })
    }, null, 2);
    var base = slug(estado.dados.titulo);
    var nome = (base.indexOf('quiz') === 0 ? base : 'quiz-' + base) + '.json';

    if (NO_ANDROID) { window.AndroidQuiz.salvarArquivo(nome, conteudo); return; }
    if (NA_PREVIA) { aviso('Na prévia não dá para baixar arquivos. No app instalado, funciona.'); return; }
    try {
      var url = URL.createObjectURL(new Blob([conteudo], { type: 'application/json' }));
      var a = h('a', { href: url, download: nome, style: 'display:none' });
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      aviso('Arquivo ' + nome + ' baixado');
    } catch (e) {
      aviso('Não foi possível exportar neste navegador.');
    }
  }

  function escolherArquivo() {
    var input = h('input', { type: 'file', accept: '.json,application/json,text/plain', style: 'display:none' });
    input.addEventListener('change', function () {
      var arquivo = input.files && input.files[0];
      if (input.parentNode) input.parentNode.removeChild(input);
      if (!arquivo) return;
      var leitor = new FileReader();
      leitor.onload = function () { importarTexto(String(leitor.result)); };
      leitor.onerror = function () { aviso('Não consegui ler esse arquivo.'); };
      leitor.readAsText(arquivo);
    });
    document.body.appendChild(input);
    input.click();
  }

  function importarTexto(texto) {
    var dados;
    try { dados = JSON.parse(texto); } catch (e) { aviso('Esse arquivo não é um quiz válido.'); return; }
    var itens = Array.isArray(dados) ? dados : (dados && Array.isArray(dados.perguntas) ? dados.perguntas : null);
    if (!itens) { aviso('Esse arquivo não é um quiz válido.'); return; }

    var validas = [];
    itens.forEach(function (it) {
      if (!it) return;
      var p = { texto: typeof it.pergunta === 'string' ? it.pergunta : it.texto, alternativas: it.alternativas, correta: it.correta };
      if (perguntaValida(p)) validas.push(normalizar(p));
    });
    if (!validas.length) { aviso('Não encontrei perguntas válidas nesse arquivo.'); return; }

    var ignoradas = itens.length - validas.length;
    var titulo = !Array.isArray(dados) && typeof dados.titulo === 'string' && dados.titulo.trim() ? dados.titulo.trim() : null;
    var resumo = 'Encontrei ' + plural(validas.length, 'pergunta', 'perguntas') + ' no arquivo' +
      (ignoradas ? ' (' + plural(ignoradas, 'ficou', 'ficaram') + ' de fora por estar incompleta)' : '') + '.';

    function concluir(substituir) {
      estado.dados.perguntas = substituir ? validas : estado.dados.perguntas.concat(validas);
      if (substituir && titulo) estado.dados.titulo = titulo;
      salvarDados();
      renderizar();
      aviso(plural(validas.length, 'pergunta importada', 'perguntas importadas'));
    }

    abrirModal({
      titulo: 'Importar perguntas',
      texto: resumo + (estado.dados.perguntas.length ? ' O que você quer fazer com as perguntas que já estão no app?' : ''),
      botoes: estado.dados.perguntas.length ? [
        { texto: 'Cancelar', classe: 'btn-texto' },
        { texto: 'Substituir as atuais', classe: 'btn-secundario', acao: function () { concluir(true); } },
        { texto: 'Juntar com as atuais', classe: 'btn-primario', foco: true, acao: function () { concluir(false); } }
      ] : [
        { texto: 'Cancelar', classe: 'btn-texto' },
        { texto: 'Importar', classe: 'btn-primario', foco: true, acao: function () { concluir(true); } }
      ]
    });
  }

  // ======================= Tela: Editor =======================

  function abrirEditor(indice) {
    var p = indice === null ? null : estado.dados.perguntas[indice];
    var e = {
      indice: indice,
      texto: p ? p.texto : '',
      alternativas: p ? p.alternativas.slice() : ['', '', '', ''],
      correta: p ? p.correta : null,
      erro: null,
      focoErro: null
    };
    e.original = JSON.stringify([e.texto, e.alternativas, e.correta]);
    estado.editor = e;
    mostrar('editor');
  }

  function editorAlterado() {
    var e = estado.editor;
    return JSON.stringify([e.texto, e.alternativas, e.correta]) !== e.original;
  }

  function sairDoEditor() {
    if (!editorAlterado()) { mostrar('perguntas'); return; }
    abrirModal({
      titulo: 'Descartar alterações?',
      texto: 'O que você escreveu nesta pergunta não será salvo.',
      botoes: [
        { texto: 'Continuar editando', classe: 'btn-secundario', foco: true },
        { texto: 'Descartar', classe: 'btn-perigo-cheio', acao: function () { mostrar('perguntas'); } }
      ]
    });
  }

  function telaEditor() {
    var e = estado.editor;
    var nova = e.indice === null;

    var texto = h('textarea', {
      id: 'campo-pergunta', class: 'entrada', rows: '3', maxlength: '280',
      placeholder: 'Escreva a pergunta aqui', 'data-foco': nova,
      oninput: function (ev) { e.texto = ev.target.value; }
    });
    texto.value = e.texto;

    var linhas = LETRAS.map(function (l, i) {
      var certa = e.correta === i;
      return h('div', { class: 'linha-alt-editor' + (certa ? ' correta' : ''), 'data-letra': l },
        h('button', {
          class: 'marcar', type: 'button', role: 'radio', 'data-marcar': String(i),
          'aria-checked': String(certa), 'aria-label': 'Marcar a alternativa ' + l + ' como correta',
          onclick: function () { e.correta = i; e.erro = null; renderizar(); focar(app.querySelector('[data-marcar="' + i + '"]'), true); }
        }, certa ? icone('certo') : l),
        h('input', {
          id: 'alt-' + i, class: 'entrada', type: 'text', maxlength: '120', value: e.alternativas[i],
          placeholder: 'Alternativa ' + l, 'aria-label': 'Texto da alternativa ' + l, autocomplete: 'off',
          oninput: function (ev) { e.alternativas[i] = ev.target.value; }
        }),
        certa ? h('span', { class: 'selo selo-certo', text: 'Correta' }) : null
      );
    });

    return h('main', { class: 'tela tela-editor' },
      cabecalho(nova ? 'Nova pergunta' : 'Editar pergunta',
        nova ? 'Vai ser a pergunta ' + (estado.dados.perguntas.length + 1) : 'Pergunta ' + (e.indice + 1), sairDoEditor),
      h('div', { class: 'editor' },
        h('div', { class: 'campo' }, h('label', { for: 'campo-pergunta', text: 'Pergunta' }), texto),
        h('div', { class: 'campo' },
          h('p', { class: 'rotulo', text: 'Alternativas' }),
          h('p', { class: 'ajuda', text: 'Escreva as 4 alternativas e toque na bolinha da correta, como num cartão-resposta.' }),
          h('div', { role: 'radiogroup', 'aria-label': 'Alternativa correta' }, linhas),
          h('p', { class: 'erro', role: 'alert', hidden: !e.erro }, icone('errado'), e.erro || '')
        ),
        h('div', { class: 'editor-botoes' },
          botao('Cancelar', 'btn-secundario', sairDoEditor),
          // para cadastrar muitas perguntas seguidas sem voltar para a lista
          nova ? botao('Salvar e escrever outra', 'btn-secundario', function () { salvarEditor(true); }, { icone: 'mais' }) : null,
          botao(nova ? 'Adicionar pergunta' : 'Salvar pergunta', 'btn-primario', function () { salvarEditor(false); }, { icone: 'certo' })
        )
      )
    );
  }

  function salvarEditor(continuar) {
    var e = estado.editor;
    var texto = e.texto.trim();
    var alts = e.alternativas.map(function (a) { return a.trim(); });
    var vazia = -1;
    for (var i = 0; i < 4; i++) { if (!alts[i]) { vazia = i; break; } }

    var erro = null, foco = null;
    if (!texto) { erro = 'Escreva a pergunta.'; foco = '#campo-pergunta'; }
    else if (vazia >= 0) { erro = 'Preencha a alternativa ' + LETRAS[vazia] + '.'; foco = '#alt-' + vazia; }
    else if (e.correta === null) { erro = 'Toque na bolinha da alternativa correta.'; foco = '[data-marcar="0"]'; }
    else {
      try { erro = typeof window.validarPergunta === 'function' ? window.validarPergunta(texto, alts, e.correta) : null; }
      catch (x) { console.warn('validarPergunta falhou:', x); erro = null; }
    }

    if (erro) {
      e.erro = String(erro);
      e.focoErro = foco;
      renderizar();
      return;
    }

    var p = { id: e.indice === null ? novoId() : estado.dados.perguntas[e.indice].id, texto: texto, alternativas: alts, correta: e.correta };
    if (e.indice === null) estado.dados.perguntas.push(p);
    else estado.dados.perguntas[e.indice] = p;
    salvarDados();

    if (continuar === true && e.indice === null) {
      aviso('Pergunta ' + estado.dados.perguntas.length + ' adicionada. Agora escreva a próxima.');
      abrirEditor(null);
      window.scrollTo(0, 0);
      return;
    }

    estado.destacar = e.indice === null ? estado.dados.perguntas.length - 1 : e.indice;
    mostrar('perguntas');
    aviso(e.indice === null ? 'Pergunta adicionada' : 'Pergunta salva');
  }

  // ======================= Ajustes =======================

  function abrirAjustes() {
    var a = estado.ajustes;

    function grupo(rotulo, opcoes, atual, aoEscolher) {
      var cont = h('div', { class: 'segmentos', role: 'radiogroup', 'aria-label': rotulo });
      opcoes.forEach(function (o) {
        var b = h('button', { class: 'segmento', type: 'button', role: 'radio', 'aria-checked': String(o.valor === atual) }, o.texto);
        b.addEventListener('click', function () {
          Array.prototype.forEach.call(cont.children, function (c) { c.setAttribute('aria-checked', 'false'); });
          b.setAttribute('aria-checked', 'true');
          aoEscolher(o.valor);
        });
        cont.appendChild(b);
      });
      return h('div', { class: 'ajuste' }, h('p', { class: 'rotulo', text: rotulo }), cont);
    }

    abrirModal({
      titulo: 'Ajustes',
      conteudo: h('div', null,
        grupo('Tema', [{ valor: 'auto', texto: 'Automático' }, { valor: 'claro', texto: 'Claro' }, { valor: 'escuro', texto: 'Escuro' }], a.tema,
          function (v) { a.tema = v; salvarAjustes(); aplicarAjustes(); }),
        grupo('Tamanho do texto', [{ valor: 1, texto: 'Normal' }, { valor: 1.15, texto: 'Grande' }, { valor: 1.3, texto: 'Enorme' }], a.escala,
          function (v) { a.escala = v; salvarAjustes(); aplicarAjustes(); }),
        grupo('Sons', [{ valor: true, texto: 'Ligados' }, { valor: false, texto: 'Desligados' }], a.som,
          function (v) { a.som = v; salvarAjustes(); if (v) tocar('acerto'); })
      ),
      botoes: [{ texto: 'Pronto', classe: 'btn-primario', foco: true }]
    });
  }

  // ======================= Janela (modal) =======================

  var modalAtual = null;
  var focoAntesDoModal = null;
  var raizModal = document.getElementById('modal-raiz');

  function abrirModal(opcoes) {
    fecharModal(true);
    focoAntesDoModal = document.activeElement;
    var caixa = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'modal-titulo' },
      h('h2', { id: 'modal-titulo', text: opcoes.titulo }),
      opcoes.texto ? h('p', { text: opcoes.texto }) : null,
      opcoes.conteudo || null,
      h('div', { class: 'modal-acoes' }, opcoes.botoes.map(function (b) {
        return botao(b.texto, b.classe || 'btn-secundario', function () { fecharModal(); if (b.acao) b.acao(); }, { 'data-foco': !!b.foco });
      }))
    );
    caixa._aoCancelar = opcoes.aoCancelar || null;
    var veu = h('div', { class: 'veu' }, caixa);
    veu.addEventListener('click', function (ev) { if (ev.target === veu) cancelarModal(); });
    raizModal.appendChild(veu);
    modalAtual = caixa;
    app.setAttribute('aria-hidden', 'true');
    focar(caixa.querySelector('[data-foco]') || caixa.querySelector('button'), true);
  }

  function fecharModal(silencioso) {
    if (!modalAtual) return false;
    raizModal.textContent = '';
    modalAtual = null;
    app.removeAttribute('aria-hidden');
    if (!silencioso && focoAntesDoModal && document.body.contains(focoAntesDoModal)) focar(focoAntesDoModal, true);
    return true;
  }

  function cancelarModal() {
    var aoCancelar = modalAtual && modalAtual._aoCancelar;
    fecharModal();
    if (aoCancelar) aoCancelar();
  }

  // ======================= Voltar (Esc, botão voltar do celular/TV) =======================

  // Devolve true se voltou uma etapa; false se já está no início (o app Android então fecha).
  function quizVoltar() {
    if (modalAtual) { cancelarModal(); return true; }
    switch (estado.tela) {
      case 'editor': sairDoEditor(); return true;
      case 'perguntas': mostrar('inicio'); return true;
      case 'rodada': mostrar('inicio'); return true;
      case 'jogo': confirmarSaida(); return true;
      case 'resultado': mostrar('inicio'); return true;
      default: return false;
    }
  }
  window.quizVoltar = quizVoltar;

  // No navegador, o botão "voltar" (celular, TV, mouse) também volta uma tela.
  var historicoArmado = false;
  function armarHistorico() {
    if (historicoArmado || NO_ANDROID) return;
    try { history.pushState({ quiz: true }, ''); historicoArmado = true; } catch (e) { /* ex.: página dentro de iframe restrito */ }
  }
  window.addEventListener('popstate', function () {
    historicoArmado = false;
    quizVoltar();
    if (estado.tela !== 'inicio' || modalAtual) armarHistorico();
  });

  // ======================= Teclado e controle remoto =======================

  var raizHtml = document.documentElement;
  raizHtml.setAttribute('data-modo', window.matchMedia && window.matchMedia('(pointer: none)').matches ? 'teclado' : 'toque');
  document.addEventListener('pointerdown', function () { raizHtml.setAttribute('data-modo', 'toque'); }, true);
  document.addEventListener('mousedown', function () { raizHtml.setAttribute('data-modo', 'toque'); }, true);

  var DIRECOES = {
    ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esquerda', ArrowRight: 'direita',
    Up: 'cima', Down: 'baixo', Left: 'esquerda', Right: 'direita'
  };

  document.addEventListener('keydown', function (e) {
    var tecla = e.key || '';
    var alvo = e.target;
    var digitando = !!alvo && (alvo.tagName === 'INPUT' || alvo.tagName === 'TEXTAREA' || alvo.isContentEditable);
    var dir = DIRECOES[tecla];
    var vinhaDoToque = raizHtml.getAttribute('data-modo') !== 'teclado';

    if (dir || tecla === 'Tab' || tecla === 'Enter') raizHtml.setAttribute('data-modo', 'teclado');

    // Voltar: Esc, ou o botão "voltar" de controles de TV (LG = 461, Samsung = 10009)
    if (tecla === 'Escape' || tecla === 'Esc' || tecla === 'GoBack' || tecla === 'BrowserBack' || e.keyCode === 461 || e.keyCode === 10009) {
      if (quizVoltar()) e.preventDefault();
      return;
    }
    if (tecla === 'Backspace' && !digitando) {
      if (quizVoltar()) e.preventDefault();
      return;
    }

    // Tab fica preso dentro da janela aberta
    if (tecla === 'Tab' && modalAtual) {
      var itens = focaveis();
      if (itens.length) {
        var pos = itens.indexOf(document.activeElement);
        var prox = e.shiftKey ? (pos <= 0 ? itens.length - 1 : pos - 1) : (pos === itens.length - 1 ? 0 : pos + 1);
        focar(itens[prox]);
        e.preventDefault();
      }
      return;
    }

    // Atalhos de resposta: 1-4 ou A-D
    if (estado.tela === 'jogo' && !modalAtual && !digitando && !e.ctrlKey && !e.metaKey && !e.altKey && tecla.length === 1) {
      var i = '1234'.indexOf(tecla);
      if (i < 0) i = 'abcd'.indexOf(tecla.toLowerCase());
      if (i >= 0) { responder(i); e.preventDefault(); return; }
    }

    if (!dir) return;

    // Como nas TVs: a primeira seta só mostra onde está o foco, sem sair do lugar.
    if (vinhaDoToque && !digitando && focaveis().indexOf(document.activeElement) >= 0) {
      e.preventDefault();
      return;
    }

    // Dentro de campos de texto, as setas continuam movendo o cursor.
    if (digitando) {
      if (alvo.tagName === 'TEXTAREA') {
        var noInicio = alvo.selectionStart === 0 && alvo.selectionEnd === 0;
        var noFim = alvo.selectionEnd === alvo.value.length;
        if (!((dir === 'cima' && noInicio) || (dir === 'baixo' && noFim))) return;
      } else if (dir === 'esquerda' || dir === 'direita') {
        return;
      }
    }

    if (mover(dir)) { e.preventDefault(); return; }
    if (dir === 'cima' || dir === 'baixo') {
      window.scrollBy(0, (dir === 'baixo' ? 1 : -1) * window.innerHeight * 0.4);
      e.preventDefault();
    }
  });

  function focaveis() {
    var raiz = modalAtual || app;
    var nos = raiz.querySelectorAll('button, input, textarea, select, a[href], [tabindex]');
    return Array.prototype.filter.call(nos, function (el) {
      if (el.disabled || el.getAttribute('tabindex') === '-1') return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  }

  // Navegação espacial: escolhe o elemento mais próximo na direção da seta.
  function mover(dir) {
    var lista = focaveis();
    if (!lista.length) return false;
    var atual = document.activeElement;
    if (lista.indexOf(atual) < 0) {
      var raiz = modalAtual || app;
      var preferido = raiz.querySelector('[data-foco]');
      focar(preferido && lista.indexOf(preferido) >= 0 ? preferido : lista[0]);
      return true;
    }
    var r = atual.getBoundingClientRect();
    var rx = (r.left + r.right) / 2, ry = (r.top + r.bottom) / 2;
    var melhor = null, melhorNota = Infinity;

    lista.forEach(function (el) {
      if (el === atual) return;
      var q = el.getBoundingClientRect();
      var qx = (q.left + q.right) / 2, qy = (q.top + q.bottom) / 2;
      var principal, lateral, desvio;
      if (dir === 'baixo' || dir === 'cima') {
        if (dir === 'baixo' ? qy <= ry + 1 : qy >= ry - 1) return;
        principal = dir === 'baixo' ? Math.max(0, q.top - r.bottom) : Math.max(0, r.top - q.bottom);
        lateral = distanciaFaixa(r.left, r.right, q.left, q.right);
        desvio = Math.abs(qx - rx);
      } else {
        if (dir === 'direita' ? qx <= rx + 1 : qx >= rx - 1) return;
        principal = dir === 'direita' ? Math.max(0, q.left - r.right) : Math.max(0, r.left - q.right);
        lateral = distanciaFaixa(r.top, r.bottom, q.top, q.bottom);
        desvio = Math.abs(qy - ry);
      }
      var nota = principal + lateral * 3 + desvio * 0.05;
      if (nota < melhorNota) { melhorNota = nota; melhor = el; }
    });

    if (!melhor) return false;
    focar(melhor);
    try { melhor.scrollIntoView({ block: 'nearest' }); } catch (e) { /* navegador antigo */ }
    return true;
  }

  function distanciaFaixa(a1, a2, b1, b2) {
    if (b2 < a1) return a1 - b2;
    if (b1 > a2) return b1 - a2;
    return 0;
  }

  // ======================= Avisos =======================

  var timerAviso = null;
  function aviso(texto) {
    var el = document.getElementById('aviso');
    el.textContent = texto;
    el.classList.add('visivel');
    clearTimeout(timerAviso);
    timerAviso = setTimeout(function () { el.classList.remove('visivel'); }, 2800);
  }
  window.quizAviso = aviso;

  function anunciar(texto) {
    var el = document.getElementById('anuncio');
    if (!el) return;
    el.textContent = '';
    setTimeout(function () { el.textContent = texto; }, 50);
  }

  // ======================= Sons (gerados na hora, sem arquivos) =======================

  var audio = null;
  var MELODIAS = {
    acerto: [[660, 0, 0.12], [880, 0.09, 0.22]],
    erro: [[330, 0, 0.16], [247, 0.13, 0.3]],
    fim: [[523, 0, 0.14], [659, 0.12, 0.14], [784, 0.24, 0.14], [1047, 0.36, 0.4]]
  };

  function tocar(tipo) {
    if (!estado.ajustes.som) return;
    try {
      var Contexto = window.AudioContext || window.webkitAudioContext;
      if (!Contexto) return;
      if (!audio) audio = new Contexto();
      if (audio.state === 'suspended' && audio.resume) audio.resume();
      MELODIAS[tipo].forEach(function (nota) {
        var osc = audio.createOscillator();
        var vol = audio.createGain();
        var t0 = audio.currentTime + nota[1];
        osc.type = tipo === 'erro' ? 'triangle' : 'sine';
        osc.frequency.value = nota[0];
        vol.gain.setValueAtTime(0.0001, t0);
        vol.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02);
        vol.gain.exponentialRampToValueAtTime(0.0001, t0 + nota[2]);
        osc.connect(vol);
        vol.connect(audio.destination);
        osc.start(t0);
        osc.stop(t0 + nota[2] + 0.05);
      });
    } catch (e) { /* sem som neste aparelho */ }
  }

  // ======================= Comemoração: chuva de bolinhas =======================

  function soltarConfete() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.getElementById('confete');
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.width = Math.round(window.innerWidth * dpr);
    var alt = canvas.height = Math.round(window.innerHeight * dpr);
    var estilo = getComputedStyle(raizHtml);
    var cores = ['--a', '--b', '--c', '--d', '--certo'].map(function (v) { return estilo.getPropertyValue(v).trim() || '#2647D0'; });
    var bolas = [];
    for (var i = 0; i < 110; i++) {
      bolas.push({
        x: Math.random() * w,
        y: -Math.random() * alt * 0.7 - 20,
        r: (5 + Math.random() * 8) * dpr,
        vy: (2.2 + Math.random() * 3.2) * dpr,
        vx: (Math.random() - 0.5) * 1.6 * dpr,
        fase: Math.random() * 6.28,
        cor: cores[i % cores.length],
        vazada: Math.random() < 0.35
      });
    }
    var inicio = null;
    function quadro(t) {
      if (inicio === null) inicio = t;
      var dt = t - inicio;
      ctx.clearRect(0, 0, w, alt);
      ctx.globalAlpha = dt > 2400 ? Math.max(0, 1 - (dt - 2400) / 700) : 1;
      bolas.forEach(function (b) {
        b.y += b.vy;
        b.x += b.vx + Math.sin(b.fase + dt / 280) * 0.7 * dpr;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        if (b.vazada) { ctx.lineWidth = 2.5 * dpr; ctx.strokeStyle = b.cor; ctx.stroke(); }
        else { ctx.fillStyle = b.cor; ctx.fill(); }
      });
      if (dt < 3100) requestAnimationFrame(quadro);
      else ctx.clearRect(0, 0, w, alt);
    }
    requestAnimationFrame(quadro);
  }

  // ======================= Início do app =======================

  aplicarAjustes(true);
  renderizar();

  // Funcionar sem internet quando o app é aberto pelo site (não se aplica ao arquivo local).
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !NA_PREVIA) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* sem modo offline */ });
    });
  }
})();
