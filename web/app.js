/*
 * Quiz: perguntas com 4 alternativas.
 *
 * Roda em qualquer navegador (celular, Windows, TV interativa) e dentro do app Android.
 * Escrito em JavaScript "clássico" (sem ?., ??, etc.) para funcionar também em TVs
 * e painéis de sala de aula com navegador desatualizado.
 *
 * Telas: inicio → rodada → jogo → resultado, e inicio → perguntas → editor.
 */
(function () {
  'use strict';

  var LETRAS = ['A', 'B', 'C', 'D'];
  var CHAVE_DADOS = 'quiz.dados.v1';
  var CHAVE_AJUSTES = 'quiz.ajustes.v1';
  var NO_ANDROID = typeof window.AndroidQuiz !== 'undefined';
  var NA_PREVIA = window.QUIZ_PREVIA === true;
  var ELOGIOS = ['Mandou bem!', 'Isso mesmo!', 'Acertou!', 'Muito bem!', 'Certinho!'];

  // 40 perguntas de exemplo, separadas em 6 temas e 3 níveis (18 fáceis, 13 médias, 9 difíceis).
  // Mais abaixo entram as 21 da Copa do Mundo, as 45 do quiz literário, as 50 dos clássicos
  // e as 50 de inglês: ao todo, 206 perguntas em 13 temas.
  var EXEMPLOS = [
    { tema: 'Geografia', nivel: 'facil', texto: 'Qual é a capital do Brasil?', alternativas: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], correta: 2 },
    { tema: 'Ciências', nivel: 'facil', texto: 'Quantos planetas existem no Sistema Solar?', alternativas: ['7', '8', '9', '10'], correta: 1 },
    { tema: 'Artes', nivel: 'medio', texto: 'Quem pintou a Mona Lisa?', alternativas: ['Michelangelo', 'Van Gogh', 'Picasso', 'Leonardo da Vinci'], correta: 3 },
    { tema: 'Geografia', nivel: 'facil', texto: 'Qual é o maior oceano do planeta?', alternativas: ['Pacífico', 'Atlântico', 'Índico', 'Ártico'], correta: 0 },
    { tema: 'Ciências', nivel: 'medio', texto: 'Qual é a fórmula química da água?', alternativas: ['CO2', 'H2O', 'O2', 'NaCl'], correta: 1 },
    { tema: 'Matemática', nivel: 'medio', texto: 'Quantos lados tem um hexágono?', alternativas: ['4', '5', '8', '6'], correta: 3 },
    { tema: 'Português', nivel: 'facil', texto: 'Qual destas palavras é um verbo?', alternativas: ['Bonito', 'Mesa', 'Correr', 'Rápido'], correta: 2 },
    { tema: 'Matemática', nivel: 'medio', texto: 'Qual é o resultado de 7 × 8?', alternativas: ['56', '54', '58', '64'], correta: 0 },
    { tema: 'Matemática', nivel: 'facil', texto: 'Quanto é a metade de 50?', alternativas: ['20', '30', '25', '15'], correta: 2 },
    { tema: 'Matemática', nivel: 'dificil', texto: 'Qual destes números é primo?', alternativas: ['4', '7', '9', '15'], correta: 1 },
    { tema: 'Matemática', nivel: 'facil', texto: 'Quantos minutos tem uma hora?', alternativas: ['60', '30', '100', '120'], correta: 0 },
    { tema: 'Matemática', nivel: 'facil', texto: 'Quanto é 15 + 27?', alternativas: ['32', '41', '52', '42'], correta: 3 },
    { tema: 'Matemática', nivel: 'facil', texto: 'Quantos centímetros tem um metro?', alternativas: ['10', '100', '1000', '50'], correta: 1 },
    { tema: 'Matemática', nivel: 'facil', texto: 'Qual é o dobro de 12?', alternativas: ['14', '22', '24', '36'], correta: 2 },
    { tema: 'Ciências', nivel: 'facil', texto: 'Qual é o maior planeta do Sistema Solar?', alternativas: ['Júpiter', 'Terra', 'Saturno', 'Netuno'], correta: 0 },
    { tema: 'Ciências', nivel: 'medio', texto: 'Qual gás as plantas liberam na fotossíntese?', alternativas: ['Gás carbônico', 'Nitrogênio', 'Hélio', 'Oxigênio'], correta: 3 },
    { tema: 'Ciências', nivel: 'facil', texto: 'Qual órgão bombeia o sangue pelo corpo?', alternativas: ['Pulmão', 'Coração', 'Fígado', 'Estômago'], correta: 1 },
    { tema: 'Ciências', nivel: 'facil', texto: 'Em que estado físico está a água no gelo?', alternativas: ['Líquido', 'Gasoso', 'Sólido', 'Plasma'], correta: 2 },
    { tema: 'Ciências', nivel: 'dificil', texto: 'Quantos ossos tem o corpo humano adulto?', alternativas: ['206', '106', '306', '156'], correta: 0 },
    { tema: 'Ciências', nivel: 'medio', texto: 'Qual destes animais é um mamífero?', alternativas: ['Tubarão', 'Pinguim', 'Jacaré', 'Baleia'], correta: 3 },
    { tema: 'Ciências', nivel: 'dificil', texto: 'Qual é a estrela mais próxima da Terra?', alternativas: ['Sirius', 'O Sol', 'Alfa Centauri', 'Estrela Polar'], correta: 1 },
    { tema: 'Geografia', nivel: 'facil', texto: 'Qual é o maior país da América do Sul?', alternativas: ['Argentina', 'Peru', 'Brasil', 'Colômbia'], correta: 2 },
    { tema: 'Geografia', nivel: 'dificil', texto: 'Qual é o rio com mais água do mundo?', alternativas: ['Amazonas', 'Nilo', 'Mississippi', 'São Francisco'], correta: 0 },
    { tema: 'Geografia', nivel: 'medio', texto: 'Em qual região do Brasil fica a Bahia?', alternativas: ['Norte', 'Sudeste', 'Sul', 'Nordeste'], correta: 3 },
    { tema: 'Geografia', nivel: 'medio', texto: 'Qual é a capital de Portugal?', alternativas: ['Porto', 'Lisboa', 'Madri', 'Coimbra'], correta: 1 },
    { tema: 'Geografia', nivel: 'dificil', texto: 'Em que continente fica o Quênia?', alternativas: ['Ásia', 'Europa', 'África', 'Oceania'], correta: 2 },
    { tema: 'Geografia', nivel: 'medio', texto: 'Qual é a capital de Minas Gerais?', alternativas: ['Belo Horizonte', 'Uberlândia', 'Ouro Preto', 'Juiz de Fora'], correta: 0 },
    { tema: 'Geografia', nivel: 'dificil', texto: 'Qual é o ponto mais alto do Brasil?', alternativas: ['Pico da Bandeira', 'Monte Roraima', 'Pico Paraná', 'Pico da Neblina'], correta: 3 },
    { tema: 'História', nivel: 'medio', texto: 'Em que ano o Brasil declarou sua independência?', alternativas: ['1500', '1822', '1889', '1888'], correta: 1 },
    { tema: 'História', nivel: 'medio', texto: 'Quem proclamou a independência do Brasil?', alternativas: ['Tiradentes', 'Dom Pedro II', 'Dom Pedro I', 'Deodoro da Fonseca'], correta: 2 },
    { tema: 'História', nivel: 'dificil', texto: 'Em que ano a Lei Áurea aboliu a escravidão no Brasil?', alternativas: ['1888', '1822', '1889', '1850'], correta: 0 },
    { tema: 'História', nivel: 'facil', texto: 'Que povo construiu as pirâmides de Gizé?', alternativas: ['Romanos', 'Gregos', 'Maias', 'Egípcios'], correta: 3 },
    { tema: 'História', nivel: 'dificil', texto: 'Quem foi o primeiro presidente do Brasil?', alternativas: ['Getúlio Vargas', 'Deodoro da Fonseca', 'Floriano Peixoto', 'Juscelino Kubitschek'], correta: 1 },
    { tema: 'Português', nivel: 'medio', texto: 'Qual é o plural de "pão"?', alternativas: ['Pãos', 'Pões', 'Pães', 'Pãoes'], correta: 2 },
    { tema: 'Português', nivel: 'facil', texto: 'Qual é o contrário de "alegre"?', alternativas: ['Triste', 'Feliz', 'Contente', 'Animado'], correta: 0 },
    { tema: 'Português', nivel: 'medio', texto: 'Quantas sílabas tem a palavra "borboleta"?', alternativas: ['2', '3', '5', '4'], correta: 3 },
    { tema: 'Português', nivel: 'dificil', texto: 'Qual destas palavras está escrita corretamente?', alternativas: ['Excessão', 'Exceção', 'Exseção', 'Ecessão'], correta: 1 },
    { tema: 'Português', nivel: 'facil', texto: 'Qual palavra quer dizer o mesmo que "veloz"?', alternativas: ['Lento', 'Pesado', 'Rápido', 'Calmo'], correta: 2 },
    { tema: 'Artes', nivel: 'facil', texto: 'Quantas cores tem o arco-íris, tradicionalmente?', alternativas: ['7', '5', '6', '8'], correta: 0 },
    { tema: 'Artes', nivel: 'facil', texto: 'Qual instrumento musical tem teclas brancas e pretas?', alternativas: ['Violão', 'Flauta', 'Bateria', 'Piano'], correta: 3 }
  ];

  // Perguntas sobre a história da Copa do Mundo (6 fáceis, 9 médias, 6 difíceis),
  // feitas a partir do texto de História enviado pela professora.
  var COPA_DO_MUNDO = [
    { tema: 'Copa do Mundo', nivel: 'facil', texto: 'Em que ano aconteceu a primeira Copa do Mundo?', alternativas: ['1904', '1930', '1950', '1928'], correta: 1 },
    { tema: 'Copa do Mundo', nivel: 'facil', texto: 'Qual país sediou a primeira Copa do Mundo?', alternativas: ['Brasil', 'Argentina', 'Uruguai', 'Itália'], correta: 2 },
    { tema: 'Copa do Mundo', nivel: 'facil', texto: 'Qual seleção venceu a primeira Copa do Mundo?', alternativas: ['Uruguai', 'Argentina', 'Brasil', 'França'], correta: 0 },
    { tema: 'Copa do Mundo', nivel: 'facil', texto: 'Por que as Copas de 1942 e 1946 não aconteceram?', alternativas: ['Por falta de dinheiro', 'Porque nenhum país quis sediar', 'Por causa da Primeira Guerra Mundial', 'Por causa da Segunda Guerra Mundial'], correta: 3 },
    { tema: 'Copa do Mundo', nivel: 'facil', texto: 'Qual país vai sediar a Copa do Mundo feminina de 2027?', alternativas: ['Estados Unidos', 'Brasil', 'Japão', 'Alemanha'], correta: 1 },
    { tema: 'Copa do Mundo', nivel: 'facil', texto: 'Quem era o presidente da FIFA que organizou a primeira Copa do Mundo?', alternativas: ['Thomas Lipton', 'João Havelange', 'Jules Rimet', 'Charles Miller'], correta: 2 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Em que ano a FIFA foi criada?', alternativas: ['1904', '1930', '1914', '1889'], correta: 0 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Em que cidade a FIFA foi criada?', alternativas: ['Londres', 'Zurique', 'Paris', 'Roma'], correta: 2 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Por que o Uruguai foi escolhido para sediar a primeira Copa do Mundo?', alternativas: ['Era o país mais rico do mundo', 'Era bicampeão olímpico de futebol', 'Foi sorteado pela FIFA', 'Tinha o maior número de clubes'], correta: 1 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Quantas seleções disputaram a primeira Copa do Mundo?', alternativas: ['8', '16', '32', '13'], correta: 3 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Quem pagou as despesas das seleções na primeira Copa do Mundo?', alternativas: ['A FIFA', 'O governo do Uruguai', 'Cada seleção pagou a sua', 'O Comitê Olímpico'], correta: 1 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Até onde o Brasil chegou na Copa do Mundo de 1930?', alternativas: ['Foi campeão', 'Foi vice-campeão', 'Caiu na semifinal', 'Caiu na primeira fase'], correta: 3 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Em que ano a Copa do Mundo voltou a ser disputada, depois da Segunda Guerra?', alternativas: ['1950', '1946', '1948', '1954'], correta: 0 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Em que ano aconteceu a primeira Copa do Mundo de futebol feminino?', alternativas: ['1991', '1970', '1950', '2007'], correta: 0 },
    { tema: 'Copa do Mundo', nivel: 'medio', texto: 'Qual seleção tem mais títulos na Copa do Mundo feminina?', alternativas: ['Alemanha', 'Japão', 'Estados Unidos', 'Brasil'], correta: 2 },
    { tema: 'Copa do Mundo', nivel: 'dificil', texto: 'Quantos países fundaram a FIFA, em 1904?', alternativas: ['5', '7', '11', '13'], correta: 1 },
    { tema: 'Copa do Mundo', nivel: 'dificil', texto: 'Em que cidade a FIFA decidiu, em 1928, criar a Copa do Mundo?', alternativas: ['Paris', 'Montevidéu', 'Amsterdã', 'Londres'], correta: 2 },
    { tema: 'Copa do Mundo', nivel: 'dificil', texto: 'Qual é considerado o primeiro torneio internacional de futebol entre clubes, criado em 1909?', alternativas: ['Troféu Sir Thomas Lipton', 'Taça Jules Rimet', 'Copa Libertadores', 'Copa das Confederações'], correta: 0 },
    { tema: 'Copa do Mundo', nivel: 'dificil', texto: 'O que prejudicou a seleção brasileira na Copa do Mundo de 1930?', alternativas: ['Lesões de vários jogadores', 'A falta de dinheiro para viajar', 'Brigas entre paulistas e cariocas', 'Uma briga com a FIFA'], correta: 2 },
    { tema: 'Copa do Mundo', nivel: 'dificil', texto: 'Quais países se ofereceram para sediar a Copa do Mundo de 1942?', alternativas: ['Itália, França e Uruguai', 'Inglaterra, Espanha e México', 'Estados Unidos, Chile e Peru', 'Alemanha, Brasil e Argentina'], correta: 3 },
    { tema: 'Copa do Mundo', nivel: 'dificil', texto: 'Para qual seleção o Brasil perdeu a final da Copa do Mundo feminina de 2007?', alternativas: ['Estados Unidos', 'Noruega', 'Japão', 'Alemanha'], correta: 3 }
  ];

  // Quiz literário: 15 perguntas de cada saga (5 fáceis, 6 médias, 4 difíceis),
  // com os nomes usados nas edições brasileiras dos livros.
  var LITERARIO = [
    { tema: 'Harry Potter', nivel: 'facil', texto: 'Qual é o nome da coruja de Harry Potter?', alternativas: ['Edwiges', 'Bichento', 'Perebas', 'Fawkes'], correta: 0 },
    { tema: 'Harry Potter', nivel: 'facil', texto: 'Em qual casa de Hogwarts Harry Potter fica?', alternativas: ['Sonserina', 'Corvinal', 'Grifinória', 'Lufa-Lufa'], correta: 2 },
    { tema: 'Harry Potter', nivel: 'facil', texto: 'Qual é o formato da cicatriz na testa de Harry Potter?', alternativas: ['Uma estrela', 'Um raio', 'Uma lua', 'Um círculo'], correta: 1 },
    { tema: 'Harry Potter', nivel: 'facil', texto: 'Quem escreveu a saga Harry Potter?', alternativas: ['J.R.R. Tolkien', 'Rick Riordan', 'C.S. Lewis', 'J.K. Rowling'], correta: 3 },
    { tema: 'Harry Potter', nivel: 'facil', texto: 'De qual plataforma sai o Expresso de Hogwarts?', alternativas: ['Plataforma 7', 'Plataforma 10½', 'Plataforma 9¾', 'Plataforma 3¼'], correta: 2 },
    { tema: 'Harry Potter', nivel: 'medio', texto: 'Qual é a posição de Harry no time de quadribol?', alternativas: ['Goleiro', 'Batedor', 'Artilheiro', 'Apanhador'], correta: 3 },
    { tema: 'Harry Potter', nivel: 'medio', texto: 'Qual feitiço desarma o adversário?', alternativas: ['Lumos', 'Expelliarmus', 'Wingardium Leviosa', 'Alohomora'], correta: 1 },
    { tema: 'Harry Potter', nivel: 'medio', texto: 'Como se chama o elfo doméstico que Harry liberta no segundo livro?', alternativas: ['Dobby', 'Monstro', 'Winky', 'Bicuço'], correta: 0 },
    { tema: 'Harry Potter', nivel: 'medio', texto: 'Quem é o padrinho de Harry Potter?', alternativas: ['Remo Lupin', 'Rúbeo Hagrid', 'Sirius Black', 'Alvo Dumbledore'], correta: 2 },
    { tema: 'Harry Potter', nivel: 'medio', texto: 'Como os bruxos chamam as pessoas que não têm magia?', alternativas: ['Aurores', 'Trouxas', 'Duendes', 'Sangues-puros'], correta: 1 },
    { tema: 'Harry Potter', nivel: 'medio', texto: 'Quantos livros tem a saga principal de Harry Potter?', alternativas: ['5', '6', '8', '7'], correta: 3 },
    { tema: 'Harry Potter', nivel: 'dificil', texto: 'Qual é a forma do Patrono de Harry Potter?', alternativas: ['Um lobo', 'Uma lontra', 'Um cervo', 'Uma fênix'], correta: 2 },
    { tema: 'Harry Potter', nivel: 'dificil', texto: 'Como se chama o cão de três cabeças que guarda a Pedra Filosofal?', alternativas: ['Fofo', 'Canino', 'Bicuço', 'Norberto'], correta: 0 },
    { tema: 'Harry Potter', nivel: 'dificil', texto: 'Qual é o nome da cobra de Voldemort?', alternativas: ['Basilisco', 'Nagini', 'Aragogue', 'Grope'], correta: 1 },
    { tema: 'Harry Potter', nivel: 'dificil', texto: 'Qual era o nome verdadeiro de Voldemort?', alternativas: ['Pedro Pettigrew', 'Tom Riddle', 'Lúcio Malfoy', 'Severo Snape'], correta: 1 },

    { tema: 'Percy Jackson', nivel: 'facil', texto: 'Quem é o pai de Percy Jackson?', alternativas: ['Zeus', 'Hades', 'Poseidon', 'Apolo'], correta: 2 },
    { tema: 'Percy Jackson', nivel: 'facil', texto: 'Quem escreveu a saga Percy Jackson e os Olimpianos?', alternativas: ['Rick Riordan', 'J.K. Rowling', 'Suzanne Collins', 'J.R.R. Tolkien'], correta: 0 },
    { tema: 'Percy Jackson', nivel: 'facil', texto: 'Como se chama o acampamento onde Percy Jackson treina?', alternativas: ['Acampamento Olimpo', 'Acampamento Meio-Sangue', 'Acampamento Atlântida', 'Acampamento Titã'], correta: 1 },
    { tema: 'Percy Jackson', nivel: 'facil', texto: 'Que tipo de criatura é Grover, o melhor amigo de Percy?', alternativas: ['Um centauro', 'Um ciclope', 'Um minotauro', 'Um sátiro'], correta: 3 },
    { tema: 'Percy Jackson', nivel: 'facil', texto: 'Annabeth Chase é filha de qual deusa?', alternativas: ['Afrodite', 'Ártemis', 'Atena', 'Hera'], correta: 2 },
    { tema: 'Percy Jackson', nivel: 'medio', texto: 'No primeiro livro, Percy é acusado de roubar qual objeto?', alternativas: ['O tridente de Poseidon', 'O arco de Ártemis', 'O Velo de Ouro', 'O raio-mestre de Zeus'], correta: 3 },
    { tema: 'Percy Jackson', nivel: 'medio', texto: 'Como se chama a espada de Percy, que se transforma numa caneta?', alternativas: ['Contracorrente', 'Ferroada', 'Excalibur', 'Relâmpago'], correta: 0 },
    { tema: 'Percy Jackson', nivel: 'medio', texto: 'Qual centauro treina os heróis no acampamento?', alternativas: ['Dionísio', 'Quíron', 'Luke', 'Argos'], correta: 1 },
    { tema: 'Percy Jackson', nivel: 'medio', texto: 'Qual deus é o diretor do Acampamento Meio-Sangue?', alternativas: ['Hermes', 'Ares', 'Dionísio', 'Apolo'], correta: 2 },
    { tema: 'Percy Jackson', nivel: 'medio', texto: 'Que tipo de criatura é Tyson, o meio-irmão de Percy?', alternativas: ['Um sátiro', 'Um gigante', 'Um centauro', 'Um ciclope'], correta: 3 },
    { tema: 'Percy Jackson', nivel: 'medio', texto: 'Quantos livros tem a série Percy Jackson e os Olimpianos?', alternativas: ['3', '5', '7', '10'], correta: 1 },
    { tema: 'Percy Jackson', nivel: 'dificil', texto: 'Luke Castellan é filho de qual deus?', alternativas: ['Hermes', 'Ares', 'Apolo', 'Hefesto'], correta: 0 },
    { tema: 'Percy Jackson', nivel: 'dificil', texto: 'Qual titã, pai dos deuses do Olimpo, é o grande vilão da série?', alternativas: ['Atlas', 'Hipérion', 'Prometeu', 'Cronos'], correta: 3 },
    { tema: 'Percy Jackson', nivel: 'dificil', texto: 'Como se chama a cadela infernal de estimação de Percy?', alternativas: ['Cérbero', 'Sra. O’Leary', 'Argos', 'Blackjack'], correta: 1 },
    { tema: 'Percy Jackson', nivel: 'dificil', texto: 'Em qual prédio de Nova York fica a entrada para o Olimpo?', alternativas: ['Estátua da Liberdade', 'Central Park', 'Empire State Building', 'Ponte do Brooklyn'], correta: 2 },

    { tema: 'O Senhor dos Anéis', nivel: 'facil', texto: 'Quem escreveu O Senhor dos Anéis?', alternativas: ['C.S. Lewis', 'J.K. Rowling', 'J.R.R. Tolkien', 'Rick Riordan'], correta: 2 },
    { tema: 'O Senhor dos Anéis', nivel: 'facil', texto: 'Qual hobbit recebe a missão de destruir o Um Anel?', alternativas: ['Bilbo', 'Frodo', 'Sam', 'Pippin'], correta: 1 },
    { tema: 'O Senhor dos Anéis', nivel: 'facil', texto: 'Que criatura chama o Anel de "meu precioso"?', alternativas: ['Gollum', 'Sauron', 'Saruman', 'Gandalf'], correta: 0 },
    { tema: 'O Senhor dos Anéis', nivel: 'facil', texto: 'Qual mago guia a Sociedade do Anel?', alternativas: ['Saruman', 'Radagast', 'Elrond', 'Gandalf'], correta: 3 },
    { tema: 'O Senhor dos Anéis', nivel: 'facil', texto: 'Como se chama a terra dos hobbits?', alternativas: ['Mordor', 'Gondor', 'Rohan', 'O Condado'], correta: 3 },
    { tema: 'O Senhor dos Anéis', nivel: 'medio', texto: 'Onde o Um Anel precisa ser destruído?', alternativas: ['Em Valfenda', 'Em Minas Tirith', 'Na Montanha da Perdição', 'No Condado'], correta: 2 },
    { tema: 'O Senhor dos Anéis', nivel: 'medio', texto: 'Quantos membros tem a Sociedade do Anel?', alternativas: ['7', '9', '12', '5'], correta: 1 },
    { tema: 'O Senhor dos Anéis', nivel: 'medio', texto: 'Qual é o nome do elfo arqueiro da Sociedade do Anel?', alternativas: ['Legolas', 'Elrond', 'Gimli', 'Boromir'], correta: 0 },
    { tema: 'O Senhor dos Anéis', nivel: 'medio', texto: 'Quem forjou o Um Anel?', alternativas: ['Saruman', 'Gollum', 'Elrond', 'Sauron'], correta: 3 },
    { tema: 'O Senhor dos Anéis', nivel: 'medio', texto: 'Qual é o nome do jardineiro que acompanha Frodo na viagem?', alternativas: ['Merry', 'Sam', 'Pippin', 'Bilbo'], correta: 1 },
    { tema: 'O Senhor dos Anéis', nivel: 'medio', texto: 'O Senhor dos Anéis é dividido em quantos volumes?', alternativas: ['3', '2', '5', '7'], correta: 0 },
    { tema: 'O Senhor dos Anéis', nivel: 'dificil', texto: 'Como se chama a espada de Frodo, que brilha quando há orcs por perto?', alternativas: ['Andúril', 'Glamdring', 'Ferroada', 'Contracorrente'], correta: 2 },
    { tema: 'O Senhor dos Anéis', nivel: 'dificil', texto: 'Em qual cidade dos elfos a Sociedade do Anel é formada?', alternativas: ['Valfenda', 'Lothlórien', 'Moria', 'Isengard'], correta: 0 },
    { tema: 'O Senhor dos Anéis', nivel: 'dificil', texto: 'Quantos anos Bilbo completa na festa de aniversário do começo da história?', alternativas: ['100', '99', '111', '120'], correta: 2 },
    { tema: 'O Senhor dos Anéis', nivel: 'dificil', texto: 'Que criaturas parecidas com árvores ajudam a derrotar Saruman?', alternativas: ['Os Orcs', 'Os Ents', 'Os Nazgûl', 'Os Trolls'], correta: 1 }
  ];

  // Clássicos da literatura: contos clássicos infantis (20) e clássicos brasileiros (30).
  // Nos contos, só detalhes que são iguais nos livros originais e nas versões mais conhecidas,
  // ou com a versão dita na própria pergunta (ex.: a fada madrinha é da versão de Perrault).
  var CLASSICOS = [
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'Quem escreveu Peter Pan?', alternativas: ['Charles Perrault', 'J.M. Barrie', 'Hans Christian Andersen', 'Lewis Carroll'], correta: 1 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Como se chama a terra onde Peter Pan mora?', alternativas: ['País das Maravilhas', 'Nárnia', 'Terra do Nunca', 'Terra de Oz'], correta: 2 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Qual é o nome da fadinha amiga de Peter Pan?', alternativas: ['Sininho', 'Fada Madrinha', 'Fada Azul', 'Flora'], correta: 0 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Qual é o nome do pirata inimigo de Peter Pan?', alternativas: ['Barba Negra', 'Long John Silver', 'Capitão Nemo', 'Capitão Gancho'], correta: 3 },
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'Que animal engoliu a mão do Capitão Gancho?', alternativas: ['Um tubarão', 'Um crocodilo', 'Uma baleia', 'Um leão'], correta: 1 },
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'Como se chama a menina que vai com os irmãos para a Terra do Nunca?', alternativas: ['Alice', 'Dorothy', 'Wendy', 'Lúcia'], correta: 2 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Até que horas durava o encanto da fada madrinha de Cinderela?', alternativas: ['Meia-noite', 'Dez da noite', 'Uma da manhã', 'O amanhecer'], correta: 0 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Em que a fada madrinha de Cinderela transformou uma abóbora?', alternativas: ['Num cavalo', 'Num vestido', 'Num palácio', 'Numa carruagem'], correta: 3 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'O que Cinderela perdeu ao fugir do baile?', alternativas: ['Um colar', 'Um sapatinho de cristal', 'Uma luva', 'Uma coroa'], correta: 1 },
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'Como o príncipe encontrou Cinderela depois do baile?', alternativas: ['Seguindo as pegadas dela', 'Reconhecendo a voz dela', 'Pedindo que as moças provassem o sapatinho', 'Mostrando um retrato dela'], correta: 2 },
    { tema: 'Clássicos infantis', nivel: 'dificil', texto: 'Quem escreveu a versão de Cinderela com fada madrinha e carruagem de abóbora?', alternativas: ['Charles Perrault', 'Os Irmãos Grimm', 'Hans Christian Andersen', 'Monteiro Lobato'], correta: 0 },
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'Quem escreveu A Pequena Sereia?', alternativas: ['Os Irmãos Grimm', 'Charles Perrault', 'J.M. Barrie', 'Hans Christian Andersen'], correta: 3 },
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'O que a Pequena Sereia entrega à bruxa do mar em troca das pernas?', alternativas: ['O cabelo', 'A voz', 'A coroa', 'A memória'], correta: 1 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Por quem a Pequena Sereia se apaixona?', alternativas: ['Por um pescador', 'Por um pirata', 'Por um príncipe', 'Por um tritão'], correta: 2 },
    { tema: 'Clássicos infantis', nivel: 'dificil', texto: 'Em que país nasceu Hans Christian Andersen, autor de A Pequena Sereia?', alternativas: ['Dinamarca', 'Alemanha', 'França', 'Inglaterra'], correta: 0 },
    { tema: 'Clássicos infantis', nivel: 'medio', texto: 'Quem escreveu a versão mais conhecida de Branca de Neve?', alternativas: ['Charles Perrault', 'Os Irmãos Grimm', 'Esopo', 'Hans Christian Andersen'], correta: 1 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Quantos anões vivem com Branca de Neve?', alternativas: ['5', '6', '9', '7'], correta: 3 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'O que a rainha pergunta ao espelho mágico?', alternativas: ['Quem é a mais rica', 'Quem é a mais sábia', 'Quem é a mais bela', 'Quem é a mais forte'], correta: 2 },
    { tema: 'Clássicos infantis', nivel: 'facil', texto: 'Com qual fruta envenenada a rainha engana Branca de Neve?', alternativas: ['Uma maçã', 'Uma pera', 'Um morango', 'Uma uva'], correta: 0 },
    { tema: 'Clássicos infantis', nivel: 'dificil', texto: 'No conto dos Irmãos Grimm, quantas vezes a rainha disfarçada tenta matar Branca de Neve?', alternativas: ['1', '2', '5', '3'], correta: 3 },

    { tema: 'Clássicos brasileiros', nivel: 'facil', texto: 'Quem criou o Sítio do Picapau Amarelo?', alternativas: ['Ziraldo', 'Monteiro Lobato', 'Machado de Assis', 'Ruth Rocha'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'facil', texto: 'Como se chama a boneca de pano falante do Sítio do Picapau Amarelo?', alternativas: ['Narizinho', 'Cuca', 'Emília', 'Tia Nastácia'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Qual personagem do Sítio do Picapau Amarelo é um sabugo de milho muito sábio?', alternativas: ['Visconde de Sabugosa', 'Marquês de Rabicó', 'Saci', 'Pedrinho'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'facil', texto: 'Quem escreveu O Menino Maluquinho?', alternativas: ['Mauricio de Sousa', 'Monteiro Lobato', 'Ana Maria Machado', 'Ziraldo'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'facil', texto: 'O que o Menino Maluquinho usa na cabeça?', alternativas: ['Um boné', 'Uma panela', 'Um chapéu', 'Uma coroa'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Qual é o nome do menino de Meu Pé de Laranja Lima?', alternativas: ['Pedrinho', 'Bentinho', 'Zezé', 'Juca'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Em Meu Pé de Laranja Lima, como Zezé chama o seu pé de laranja lima?', alternativas: ['Minguinho', 'Xodó', 'Galhinho', 'Totoca'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Quem escreveu Dom Casmurro?', alternativas: ['José de Alencar', 'Graciliano Ramos', 'Jorge Amado', 'Machado de Assis'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Em Dom Casmurro, qual personagem tem "olhos de ressaca"?', alternativas: ['Iracema', 'Capitu', 'Gabriela', 'Macabéa'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Qual é a grande dúvida de Bentinho em Dom Casmurro?', alternativas: ['Quem matou o seu pai', 'Onde está o tesouro da família', 'Se Capitu o traiu com Escobar', 'Se deve se mudar para Portugal'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Memórias Póstumas de Brás Cubas é narrado por quem?', alternativas: ['Um defunto', 'Um cachorro', 'Uma criança', 'Um padre'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Em O Alienista, de Machado de Assis, como se chama o hospício de Simão Bacamarte?', alternativas: ['Casa Amarela', 'Solar dos Loucos', 'Pavilhão Azul', 'Casa Verde'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Quem escreveu Iracema?', alternativas: ['Machado de Assis', 'José de Alencar', 'Castro Alves', 'Gonçalves Dias'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Como Iracema é chamada no romance de José de Alencar?', alternativas: ['A moça dos olhos de ressaca', 'A rainha da floresta', 'A virgem dos lábios de mel', 'A flor do sertão'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Em O Guarani, de José de Alencar, qual é o nome do indígena que protege Ceci?', alternativas: ['Peri', 'Ubirajara', 'Poti', 'Macunaíma'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Qual é o subtítulo de Macunaíma, de Mário de Andrade?', alternativas: ['O guerreiro da floresta', 'O rei do sertão', 'O menino do mato', 'O herói sem nenhum caráter'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Qual é a frase que Macunaíma vive repetindo?', alternativas: ['"Ao vencedor, as batatas!"', '"Ai, que preguiça!"', '"Minha terra tem palmeiras"', '"Tinha uma pedra no meio do caminho"'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Quem escreveu Vidas Secas?', alternativas: ['Jorge Amado', 'Rachel de Queiroz', 'Graciliano Ramos', 'Guimarães Rosa'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Como se chama a cachorra da família em Vidas Secas?', alternativas: ['Baleia', 'Lassie', 'Pintada', 'Branquinha'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Quem escreveu O Cortiço?', alternativas: ['Lima Barreto', 'Euclides da Cunha', 'Machado de Assis', 'Aluísio Azevedo'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Em Capitães da Areia, de Jorge Amado, quem é o líder dos meninos?', alternativas: ['Sem-Pernas', 'Pedro Bala', 'Professor', 'Gato'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Em que cidade se passa Capitães da Areia?', alternativas: ['Recife', 'Rio de Janeiro', 'Salvador', 'Fortaleza'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Qual é o nome da personagem principal de A Hora da Estrela, de Clarice Lispector?', alternativas: ['Macabéa', 'Capitu', 'Gabriela', 'Aurélia'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Quem escreveu Grande Sertão: Veredas?', alternativas: ['Graciliano Ramos', 'Jorge Amado', 'Erico Verissimo', 'Guimarães Rosa'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'O romance O Quinze, de Rachel de Queiroz, fala de qual acontecimento?', alternativas: ['A Proclamação da República', 'A grande seca de 1915', 'A Guerra de Canudos', 'A chegada da família real'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'facil', texto: 'Como continua o verso "Minha terra tem palmeiras..."?', alternativas: ['"onde mora o beija-flor"', '"onde corre o rio-mar"', '"onde canta o sabiá"', '"onde brilha o luar"'], correta: 2 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Qual poeta ficou conhecido como "o poeta dos escravos"?', alternativas: ['Castro Alves', 'Álvares de Azevedo', 'Olavo Bilac', 'Gonçalves Dias'], correta: 0 },
    { tema: 'Clássicos brasileiros', nivel: 'medio', texto: 'Qual poeta escreveu "No meio do caminho tinha uma pedra"?', alternativas: ['Manuel Bandeira', 'Vinicius de Moraes', 'Cecília Meireles', 'Carlos Drummond de Andrade'], correta: 3 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Os Sertões, de Euclides da Cunha, conta a história de qual conflito?', alternativas: ['A Guerra do Paraguai', 'A Guerra de Canudos', 'A Revolução Farroupilha', 'A Inconfidência Mineira'], correta: 1 },
    { tema: 'Clássicos brasileiros', nivel: 'dificil', texto: 'Quem escreveu Triste Fim de Policarpo Quaresma?', alternativas: ['Aluísio Azevedo', 'Machado de Assis', 'Lima Barreto', 'Monteiro Lobato'], correta: 2 }
  ];

  // Inglês: 50 perguntas sobre animais (17 fáceis, 17 médias, 16 difíceis), a partir das
  // perguntas da professora. As dela estão aqui adaptadas para 4 alternativas.
  var INGLES = [
    { tema: 'Inglês', nivel: 'facil', texto: 'Which pet is often called “man’s best friend”?', alternativas: ['Horse', 'Dog', 'Cat', 'Hamster'], correta: 1 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Where does a pet fish usually live?', alternativas: ['In a birdcage', 'In a dog house', 'In an aquarium or fishbowl', 'In a litter box'], correta: 2 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What do you call the daily activity of taking a dog outside on a leash for exercise and bathroom breaks?', alternativas: ['Grooming', 'Feeding', 'Walking', 'Hibernating'], correta: 2 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which animal makes the sound “cock-a-doodle-doo”?', alternativas: ['Cat', 'Dog', 'Rooster', 'Duck'], correta: 2 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What sound does a cat make?', alternativas: ['Meow', 'Woof', 'Moo', 'Quack'], correta: 0 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What sound does a cow make?', alternativas: ['Oink', 'Moo', 'Baa', 'Neigh'], correta: 1 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which animal says “quack”?', alternativas: ['Duck', 'Pig', 'Sheep', 'Horse'], correta: 0 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What is a baby dog called?', alternativas: ['A kitten', 'A puppy', 'A calf', 'A chick'], correta: 1 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What is a baby cat called?', alternativas: ['A puppy', 'A foal', 'A kitten', 'A lamb'], correta: 2 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which animal has a very long neck?', alternativas: ['Elephant', 'Zebra', 'Lion', 'Giraffe'], correta: 3 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which pet can learn to repeat words?', alternativas: ['Goldfish', 'Parrot', 'Turtle', 'Rabbit'], correta: 1 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What color is a goldfish usually?', alternativas: ['Blue', 'Green', 'Purple', 'Orange'], correta: 3 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which pet has a hard shell?', alternativas: ['Hamster', 'Rabbit', 'Parrot', 'Turtle'], correta: 3 },
    { tema: 'Inglês', nivel: 'facil', texto: 'How many legs does a dog have?', alternativas: ['Two', 'Six', 'Eight', 'Four'], correta: 3 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which animal gives us milk?', alternativas: ['A chicken', 'A fish', 'A cow', 'A spider'], correta: 2 },
    { tema: 'Inglês', nivel: 'facil', texto: 'Which animal has long ears and loves carrots?', alternativas: ['A snake', 'A shark', 'An owl', 'A rabbit'], correta: 3 },
    { tema: 'Inglês', nivel: 'facil', texto: 'What do bees make?', alternativas: ['Honey', 'Milk', 'Silk', 'Wool'], correta: 0 },

    { tema: 'Inglês', nivel: 'medio', texto: 'What is a female rabbit called?', alternativas: ['A doe', 'A buck', 'A bull', 'A hen'], correta: 0 },
    { tema: 'Inglês', nivel: 'medio', texto: 'In English, how many lives is a cat said to have?', alternativas: ['Five', 'Seven', 'Nine', 'Three'], correta: 2 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Which of these foods can’t dogs eat?', alternativas: ['Carrot', 'Egg', 'Rice', 'Chocolate'], correta: 3 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Which common pets were considered sacred guardians in Ancient Egypt?', alternativas: ['Cats', 'Dogs', 'Hamsters', 'Rabbits'], correta: 0 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Where do hamsters store food?', alternativas: ['In their tails', 'In their cheek pouches', 'Under their ears', 'In their paws'], correta: 1 },
    { tema: 'Inglês', nivel: 'medio', texto: 'What is a baby horse called?', alternativas: ['A calf', 'A foal', 'A cub', 'A kid'], correta: 1 },
    { tema: 'Inglês', nivel: 'medio', texto: 'What is a baby cow called?', alternativas: ['A piglet', 'A duckling', 'A lamb', 'A calf'], correta: 3 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Where does a bird lay its eggs?', alternativas: ['In a hive', 'In a burrow', 'In a nest', 'In a den'], correta: 2 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Which animal lives in a hive?', alternativas: ['A fox', 'A bat', 'A frog', 'A bee'], correta: 3 },
    { tema: 'Inglês', nivel: 'medio', texto: 'What do you call a doctor for animals?', alternativas: ['A dentist', 'A vet', 'A pilot', 'A chef'], correta: 1 },
    { tema: 'Inglês', nivel: 'medio', texto: 'What do cows eat?', alternativas: ['Meat', 'Fish', 'Grass', 'Insects'], correta: 2 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Which animal is called “the king of the jungle”?', alternativas: ['The lion', 'The tiger', 'The elephant', 'The gorilla'], correta: 0 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Complete: “A pet is a ___ animal, not a wild one.”', alternativas: ['dangerous', 'domestic', 'fast', 'hungry'], correta: 1 },
    { tema: 'Inglês', nivel: 'medio', texto: 'What is the largest animal on Earth?', alternativas: ['The elephant', 'The giraffe', 'The blue whale', 'The shark'], correta: 2 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Which of these animals can fly?', alternativas: ['A penguin', 'An ostrich', 'A kangaroo', 'A bat'], correta: 3 },
    { tema: 'Inglês', nivel: 'medio', texto: 'What does a dog wear around its neck to attach a leash?', alternativas: ['A saddle', 'A cage', 'A collar', 'A bowl'], correta: 2 },
    { tema: 'Inglês', nivel: 'medio', texto: 'Which of these animals is a reptile?', alternativas: ['A rabbit', 'A snake', 'A parrot', 'A hamster'], correta: 1 },

    { tema: 'Inglês', nivel: 'dificil', texto: 'What is a male rabbit called?', alternativas: ['A doe', 'A buck', 'A ram', 'A stallion'], correta: 1 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'Which word describes an animal that is active at night?', alternativas: ['Nocturnal', 'Herbivore', 'Domestic', 'Aquatic'], correta: 0 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What do you call an animal that eats only plants?', alternativas: ['Carnivore', 'Omnivore', 'Herbivore', 'Predator'], correta: 2 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What do you call an animal that eats both plants and meat?', alternativas: ['Carnivore', 'Herbivore', 'Insectivore', 'Omnivore'], correta: 3 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is a group of lions called?', alternativas: ['A herd', 'A pride', 'A flock', 'A school'], correta: 1 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is a group of fish called?', alternativas: ['A pack', 'A pride', 'A swarm', 'A school'], correta: 3 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is a group of sheep called?', alternativas: ['A flock', 'A pride', 'A school', 'A gaggle'], correta: 0 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is a group of wolves called?', alternativas: ['A herd', 'A flock', 'A pack', 'A colony'], correta: 2 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is a small house for a dog in the yard called?', alternativas: ['A stable', 'A kennel', 'A coop', 'A hutch'], correta: 1 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is the cage where a pet rabbit usually lives called?', alternativas: ['A hutch', 'A stable', 'A sty', 'A nest'], correta: 0 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'Which animal sleeps hanging upside down?', alternativas: ['An owl', 'A bat', 'A frog', 'A deer'], correta: 1 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What do you call the long winter sleep of animals like bears?', alternativas: ['Migration', 'Camouflage', 'Hibernation', 'Evolution'], correta: 2 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What do you call it when an animal hides by looking like its surroundings?', alternativas: ['Camouflage', 'Migration', 'Hibernation', 'Pollination'], correta: 0 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is the plural of “mouse”?', alternativas: ['Mouses', 'Meese', 'Mice', 'Mices'], correta: 2 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'What is the plural of “sheep”?', alternativas: ['Sheeps', 'Shoop', 'Sheepies', 'Sheep'], correta: 3 },
    { tema: 'Inglês', nivel: 'dificil', texto: 'Which of these animals is a mammal that lives in the sea?', alternativas: ['A shark', 'A dolphin', 'A tuna', 'An octopus'], correta: 1 }
  ];
  EXEMPLOS = EXEMPLOS.concat(COPA_DO_MUNDO, LITERARIO, CLASSICOS, INGLES);

  // Pacotes de perguntas que chegam com as atualizações do app. Quem já tem perguntas salvas
  // recebe um convite na tela inicial; nada é adicionado sem a pessoa tocar em "Adicionar".
  var PACOTES = [
    { id: 'copa-do-mundo', nome: 'Copa do Mundo', descricao: 'sobre a história das Copas, da criação da FIFA à Copa feminina', perguntas: COPA_DO_MUNDO },
    { id: 'quiz-literario', nome: 'Quiz literário', descricao: 'das sagas Harry Potter, Percy Jackson e O Senhor dos Anéis', perguntas: LITERARIO },
    { id: 'classicos', nome: 'Clássicos da literatura', descricao: 'de contos clássicos (Peter Pan, Cinderela, A Pequena Sereia e Branca de Neve) e de clássicos brasileiros', perguntas: CLASSICOS },
    { id: 'ingles-animais', nome: 'Inglês', descricao: 'em inglês sobre animais de estimação e outros bichos, do mais fácil ao mais difícil', perguntas: INGLES }
  ];

  var SEM_TEMA = 'Sem tema';
  // Tema de cada exemplo: quem já tinha os exemplos salvos de antes dos temas recebe o tema certo.
  var TEMA_DOS_EXEMPLOS = Object.create(null);
  EXEMPLOS.forEach(function (p) { TEMA_DOS_EXEMPLOS[p.texto] = p.tema; });

  // Níveis de dificuldade: o valor guardado, o nome na tela e quantas barrinhas aparecem.
  var NIVEIS = [
    { id: 'facil', nome: 'Fácil', barras: 1 },
    { id: 'medio', nome: 'Médio', barras: 2 },
    { id: 'dificil', nome: 'Difícil', barras: 3 }
  ];
  var NIVEL_PADRAO = 'medio';
  var NIVEL_DOS_EXEMPLOS = Object.create(null);
  EXEMPLOS.forEach(function (p) { NIVEL_DOS_EXEMPLOS[p.texto] = p.nivel; });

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

  function limparTema(t) {
    return typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, 40) : '';
  }

  // Aceita "facil", "Fácil", "DIFÍCIL", 1, 2 ou 3. Sem nível: o do exemplo com o mesmo texto, ou "médio".
  function lerNivel(valor, texto) {
    if (typeof valor === 'number') return valor <= 1 ? 'facil' : valor >= 3 ? 'dificil' : 'medio';
    var k = chaveTema(valor);
    if (nivelValido(k)) return k;
    return NIVEL_DOS_EXEMPLOS[texto] || NIVEL_PADRAO;
  }

  function normalizar(p) {
    // Perguntas salvas antes de existirem temas: os exemplos recebem o tema deles; as outras ficam "Sem tema".
    var tema = typeof p.tema === 'string' ? limparTema(p.tema) : (TEMA_DOS_EXEMPLOS[p.texto] || '');
    return {
      id: p.id || novoId(), tema: tema, nivel: lerNivel(p.nivel, p.texto),
      texto: p.texto, alternativas: p.alternativas.slice(), correta: p.correta
    };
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

  // Como a rodada é montada: de quais temas e níveis (vazio = todos), quantas perguntas (0 = todas),
  // sorteadas ou escolhidas, quais foram escolhidas e quais já saíram no sorteio atual.
  function lerRodada(r) {
    r = r || {};
    // Tocar num tema (ou nível) escolhe só ele; vários juntos só com o interruptor "Escolher mais
    // de um tema" (ou "de um nível") ligado. Quem tinha vários marcados de antes, quando os toques
    // se somavam, fica com o último escolhido.
    var variosTemas = r.variosTemas === true;
    var temas = idsDeTexto(r.temas);
    if (!variosTemas) temas = temas.slice(-1);
    var variosNiveis = r.variosNiveis === true;
    var niveis = idsDeTexto(r.niveis).filter(nivelValido);
    if (!variosNiveis) niveis = niveis.slice(-1);
    return {
      quantidade: [0, 5, 10, 15, 20].indexOf(r.quantidade) >= 0 ? r.quantidade : 10,
      modo: r.modo === 'escolher' ? 'escolher' : 'sortear',
      escolhidas: idsDeTexto(r.escolhidas),
      usadas: idsDeTexto(r.usadas),
      temas: temas,
      variosTemas: variosTemas,
      niveis: niveis,
      variosNiveis: variosNiveis
    };
  }

  function carregarDados() {
    var d = ler(CHAVE_DADOS);
    if (d && Array.isArray(d.perguntas)) {
      return {
        titulo: typeof d.titulo === 'string' && d.titulo.trim() ? d.titulo : 'Quiz',
        sortear: d.sortear !== false,
        perguntas: d.perguntas.filter(perguntaValida).map(normalizar),
        rodada: lerRodada(d.rodada),
        pacotes: idsDeTexto(d.pacotes)   // pacotes já adicionados ou dispensados
      };
    }
    return { titulo: 'Quiz', sortear: true, perguntas: exemplos(), rodada: lerRodada(), pacotes: PACOTES.map(function (p) { return p.id; }) };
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

  // ======================= Temas =======================

  function nomeTema(t) { return t || SEM_TEMA; }

  // Para comparar temas sem ligar para maiúsculas e acentos ("matematica" = "Matemática").
  function chaveTema(t) {
    var s = String(t || '');
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.toLowerCase().trim();
  }

  // Ordem alfabética, com "Sem tema" sempre por último.
  function compararTemas(a, b) {
    if (!a) return b ? 1 : 0;
    if (!b) return -1;
    return a.localeCompare(b, 'pt-BR', { sensitivity: 'base' });
  }

  // Os temas e quantas perguntas cada um tem.
  function listarTemas(perguntas) {
    var contagem = Object.create(null), ordem = [];
    perguntas.forEach(function (p) {
      var t = p.tema || '';
      if (!(t in contagem)) { contagem[t] = 0; ordem.push(t); }
      contagem[t]++;
    });
    return ordem.sort(compararTemas).map(function (t) { return { tema: t, total: contagem[t] }; });
  }

  // Usa a grafia de um tema que já existe ("matematica" vira "Matemática").
  function temaCanonico(t) {
    t = limparTema(t);
    if (!t) return '';
    var lista = estado.dados.perguntas;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].tema && chaveTema(lista[i].tema) === chaveTema(t)) return lista[i].tema;
    }
    return t;
  }

  function juntarNomes(nomes) {
    if (nomes.length <= 1) return nomes.join('');
    if (nomes.length === 2) return nomes[0] + ' e ' + nomes[1];
    return nomes.length + ' temas';
  }

  // ======================= Níveis de dificuldade =======================

  function nivelValido(id) { return id === 'facil' || id === 'medio' || id === 'dificil'; }

  function nivelInfo(id) {
    for (var i = 0; i < NIVEIS.length; i++) { if (NIVEIS[i].id === id) return NIVEIS[i]; }
    return nivelInfo(NIVEL_PADRAO);
  }

  // Três barrinhas, como o sinal do celular: 1 = fácil, 2 = médio, 3 = difícil.
  function marcaNivel(id) {
    return h('span', { class: 'nivel nivel-' + nivelInfo(id).barras, 'aria-hidden': 'true' }, h('i'), h('i'), h('i'));
  }

  function contarNiveis(perguntas) {
    var c = { facil: 0, medio: 0, dificil: 0 };
    perguntas.forEach(function (p) { c[nivelValido(p.nivel) ? p.nivel : NIVEL_PADRAO]++; });
    return c;
  }

  // Os níveis só aparecem no jogo e na rodada quando há perguntas de mais de um nível.
  function niveisEmUso() {
    var c = contarNiveis(estado.dados.perguntas);
    return NIVEIS.filter(function (n) { return c[n.id] > 0; }).length > 1;
  }

  // ======================= Estado =======================

  var estado = {
    tela: 'inicio',
    dados: carregarDados(),
    ajustes: carregarAjustes(),
    jogo: null,      // { rodada, indice, respostas, acertos, elogio, animarPergunta, sorteio }
    editor: null,    // { indice, texto, alternativas, correta, original, erro, focoErro }
    destacar: null,  // índice do cartão para destacar ao voltar para a lista
    focoDepois: null, // seletor do elemento que recebe o foco depois de redesenhar a tela
    filtroTema: null, // tema mostrado em "Minhas perguntas" (null = todos)
    filtroNivel: null // nível mostrado em "Minhas perguntas" (null = todos)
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
      var cartao = raiz.querySelector('.cartao[data-indice="' + estado.destacar + '"]');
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
    var ofertas = pacotesParaOferecer();
    return h('main', { class: 'tela tela-inicio' },
      barraTopo(),
      h('div', { class: 'inicio-centro' },
        marcaBolinhas(2),
        h('h1', { class: 'titulo-quiz', text: estado.dados.titulo || 'Quiz' }),
        h('p', { class: 'subtitulo', text: resumoInicio() }),
        h('div', { class: 'inicio-botoes' },
          botao('Começar', 'btn-primario btn-grande', function () { mostrar('rodada'); }, { icone: 'play', disabled: n === 0, 'data-foco': n > 0 }),
          botao('Minhas perguntas', 'btn-secundario', function () { mostrar('perguntas'); }, { icone: 'lista', 'data-foco': n === 0 })
        ),
        ofertas.map(function (oferta) {
          return h('section', { class: 'oferta-pacote', 'aria-label': 'Novas perguntas: ' + oferta.nome },
            h('div', { class: 'oferta-texto' },
              h('strong', { text: 'Novas perguntas: ' + oferta.nome }),
              h('span', { text: plural(faltandoDoPacote(oferta).length, 'pergunta', 'perguntas') + ' ' + oferta.descricao + '.' })
            ),
            h('div', { class: 'oferta-botoes' },
              botao('Adicionar', 'btn-primario', function () { adicionarPacote(oferta); }, { icone: 'mais' }),
              botao('Agora não', 'btn-texto', function () { dispensarPacote(oferta); })
            )
          );
        })
      ),
      h('p', { class: 'dica-rodape', text: 'Funciona com toque, mouse, teclado e controle remoto.' })
    );
  }

  function barraTopo() {
    return h('div', { class: 'barra-topo' },
      h('div', { class: 'logo-mini', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')),
      h('div', { class: 'barra-acoes' },
        pedidoInstalacao ? botao('Instalar', 'btn-secundario btn-instalar', instalarApp, { icone: 'importar', title: 'Instalar o Quiz neste aparelho' }) : null,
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

  // ---- Instalar como aplicativo (site aberto no Chrome ou no Edge: celular, Windows, TV) ----

  var pedidoInstalacao = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();          // em vez da faixa do navegador, o app mostra o próprio botão "Instalar"
    pedidoInstalacao = e;
    if (estado.tela === 'inicio') renderizar();
  });
  window.addEventListener('appinstalled', function () {
    pedidoInstalacao = null;
    if (estado.tela === 'inicio') renderizar();
    aviso('Quiz instalado! Procure o ícone na tela inicial ou no menu Iniciar.');
  });
  function instalarApp() {
    if (!pedidoInstalacao) return;
    var pedido = pedidoInstalacao;
    pedidoInstalacao = null;     // o navegador só deixa pedir uma vez
    pedido.prompt();
    if (pedido.userChoice && pedido.userChoice.then) {
      pedido.userChoice.then(function () { if (estado.tela === 'inicio') renderizar(); });
    } else if (estado.tela === 'inicio') {
      renderizar();
    }
  }

  // ======================= Tela: Nova rodada =======================
  // Antes de jogar: quantas perguntas (ex.: 10 de 40) e se o app sorteia ou você escolhe.

  var QUANTIDADES = [5, 10, 15, 20];

  function idsExistentes() { return estado.dados.perguntas.map(function (p) { return p.id; }); }
  function soExistentes(ids) {
    var existentes = idsExistentes();
    return ids.filter(function (id) { return existentes.indexOf(id) >= 0; });
  }

  // Temas marcados para a rodada (vazio = todos os temas), só os que ainda existem.
  function temasDaRodada() {
    var existentes = listarTemas(estado.dados.perguntas).map(function (t) { return t.tema; });
    return estado.dados.rodada.temas.filter(function (t) { return existentes.indexOf(t) >= 0; });
  }

  // As perguntas dos temas marcados (sem olhar o nível).
  function perguntasDosTemas() {
    var temas = temasDaRodada();
    var todas = estado.dados.perguntas;
    if (!temas.length) return todas.slice();
    return todas.filter(function (p) { return temas.indexOf(p.tema || '') >= 0; });
  }

  // Níveis marcados para a rodada (vazio = todos os níveis), na ordem fácil → difícil.
  function niveisDaRodada() {
    var marcados = estado.dados.rodada.niveis;
    return NIVEIS.map(function (n) { return n.id; }).filter(function (id) { return marcados.indexOf(id) >= 0; });
  }

  function textoNiveisDaRodada() {
    var niveis = niveisDaRodada();
    if (!niveis.length) return '';
    return 'nível ' + juntarNomes(niveis.map(function (n) { return nivelInfo(n).nome.toLowerCase(); }));
  }

  // As perguntas que podem entrar na rodada: as dos temas e dos níveis marcados.
  function perguntasDaRodada() {
    var niveis = niveisDaRodada();
    var dosTemas = perguntasDosTemas();
    if (!niveis.length) return dosTemas;
    return dosTemas.filter(function (p) { return niveis.indexOf(p.nivel || NIVEL_PADRAO) >= 0; });
  }

  // Perguntas marcadas em "Eu escolho" que são dos temas da rodada.
  function escolhidasDaRodada() {
    var ids = perguntasDaRodada().map(function (p) { return p.id; });
    return soExistentes(estado.dados.rodada.escolhidas).filter(function (id) { return ids.indexOf(id) >= 0; });
  }

  // Quantas perguntas a rodada terá de fato (nunca mais do que as disponíveis nos temas).
  function quantidadeEfetiva() {
    var total = perguntasDaRodada().length;
    var q = estado.dados.rodada.quantidade;
    return q === 0 ? total : Math.min(q, total);
  }

  function resumoInicio() {
    var d = estado.dados, r = d.rodada;
    var n = d.perguntas.length;
    if (n === 0) return 'Nenhuma pergunta cadastrada ainda';
    var nomeados = listarTemas(d.perguntas).filter(function (t) { return t.tema; }).length;
    var base = plural(n, 'pergunta', 'perguntas') + (nomeados >= 2 ? ' em ' + nomeados + ' temas' : '') + ' · ';
    var marcados = temasDaRodada();
    var filtro = (marcados.length ? ' de ' + juntarNomes(marcados.map(nomeTema)) : '') +
      (niveisDaRodada().length ? ', ' + textoNiveisDaRodada() : '');
    if (r.modo === 'escolher') {
      var k = escolhidasDaRodada().length;
      return base + (k ? plural(k, 'escolhida', 'escolhidas') + ' para a rodada' : 'escolha as da rodada');
    }
    var q = quantidadeEfetiva();
    var disponiveis = perguntasDaRodada().length;
    if (disponiveis === 0) return base + 'nenhuma pergunta com esses temas e níveis';
    if (q >= disponiveis) return base + (filtro ? 'rodada com as ' + disponiveis + filtro : 'rodada com todas');
    return base + 'rodadas de ' + q + ' sorteadas' + filtro;
  }

  function telaRodada() {
    var d = estado.dados, r = d.rodada;
    var cadastradas = d.perguntas.length;
    var temas = listarTemas(d.perguntas);
    var nomeados = temas.filter(function (t) { return t.tema; }).length;
    var marcados = temasDaRodada();
    var disponiveis = perguntasDaRodada();
    var total = disponiveis.length;
    var limite = quantidadeEfetiva();
    var todas = limite >= total;
    var escolher = r.modo === 'escolher';
    var escolhidas = escolhidasDaRodada();
    var cheia = escolhidas.length >= limite;
    var niveisMarcados = niveisDaRodada();
    var mostrarNivel = niveisEmUso();

    function fichaTema(nome, valor, quantas, chave) {
      var marcada = valor === null ? marcados.length === 0 : marcados.indexOf(valor) >= 0;
      return h('button', {
        class: 'ficha ficha-tema', type: 'button', role: r.variosTemas ? 'checkbox' : 'radio', 'aria-checked': String(marcada),
        'data-tema-rodada': chave, onclick: function () { alternarTemaRodada(valor, chave); }
      }, nome, h('span', { class: 'ficha-num', text: String(quantas) }));
    }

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

    // Quais temas entram (só aparece quando há mais de um tema). Tocar num tema escolhe só ele;
    // para juntar temas (como as três sagas do quiz literário), liga-se "Escolher mais de um tema".
    var blocoTemas = temas.length > 1 ? h('section', { class: 'bloco' },
      h('h2', { class: 'titulo-bloco', text: 'Quais temas?' }),
      h('div', { class: 'fichas fichas-tema', role: r.variosTemas ? 'group' : 'radiogroup', 'aria-label': 'Temas da rodada' },
        [fichaTema('Todos', null, cadastradas, 'todos')].concat(temas.map(function (t, i) {
          return fichaTema(nomeTema(t.tema), t.tema, t.total, String(i));
        }))),
      h('div', { class: 'opcao-varios' },
        interruptor('Escolher mais de um tema', r.variosTemas, mudarVariosTemas, 'varios-temas'))
    ) : null;

    // Qual nível de dificuldade (só aparece quando há perguntas de mais de um nível)
    var dosTemas = perguntasDosTemas();
    var contagemNiveis = contarNiveis(dosTemas);
    function fichaNivel(info) {
      var valor = info ? info.id : null;
      var marcada = valor === null ? niveisMarcados.length === 0 : niveisMarcados.indexOf(valor) >= 0;
      return h('button', {
        class: 'ficha ficha-tema', type: 'button', role: r.variosNiveis ? 'checkbox' : 'radio', 'aria-checked': String(marcada),
        'data-nivel-rodada': valor || 'todos', onclick: function () { alternarNivelRodada(valor); }
      },
        info ? marcaNivel(info.id) : null,
        info ? info.nome : 'Todos',
        h('span', { class: 'ficha-num', text: String(info ? contagemNiveis[info.id] : dosTemas.length) }));
    }
    var blocoNiveis = mostrarNivel ? h('section', { class: 'bloco' },
      h('h2', { class: 'titulo-bloco', text: 'Qual nível de dificuldade?' }),
      h('div', { class: 'fichas fichas-tema', role: r.variosNiveis ? 'group' : 'radiogroup', 'aria-label': 'Níveis da rodada' },
        [fichaNivel(null)].concat(NIVEIS.map(function (n) { return fichaNivel(n); }))),
      h('div', { class: 'opcao-varios' },
        interruptor('Escolher mais de um nível', r.variosNiveis, mudarVariosNiveis, 'varios-niveis'))
    ) : null;

    // Quantas perguntas já saíram no sorteio (elas só voltam depois que todas saírem)
    var monte = null;
    if (!escolher && !todas) {
      var idsDisponiveis = disponiveis.map(function (p) { return p.id; });
      var jaSairam = soExistentes(r.usadas).filter(function (id) { return idsDisponiveis.indexOf(id) >= 0; }).length;
      var textoMonte = jaSairam === 0 ? 'Nenhuma pergunta saiu ainda neste sorteio.'
        : jaSairam >= total ? 'Todas as perguntas já saíram. A próxima rodada começa um sorteio novo.'
        : 'Já saíram ' + jaSairam + ' de ' + total + ' perguntas. As próximas rodadas usam as que faltam.';
      monte = h('div', { class: 'monte' },
        h('p', { text: textoMonte }),
        jaSairam > 0 ? botao('Recomeçar o sorteio', 'btn-texto', recomecarSorteio, { icone: 'repetir' }) : null
      );
    }

    // "Eu escolho": a lista, separada por tema
    var blocoLista = null;
    if (escolher) {
      var grupos = listarTemas(disponiveis);
      var primeiro = true;
      blocoLista = h('section', { class: 'bloco', 'aria-label': 'Perguntas da rodada' },
        h('div', { class: 'barra-lista' },
          h('h2', { class: 'titulo-bloco', text: todas ? 'Marque as perguntas da rodada' : 'Marque até ' + limite + ' perguntas' }),
          h('div', { class: 'acoes-escolha' },
            botao('Completar sorteando', 'btn-texto', completarSorteando, { icone: 'dado', disabled: cheia }),
            botao('Limpar', 'btn-texto', limparEscolha, { icone: 'fechar', disabled: escolhidas.length === 0 })
          )
        ),
        grupos.map(function (g) {
          var doTema = disponiveis.filter(function (p) { return (p.tema || '') === g.tema; });
          return h('div', { class: 'grupo-escolha' },
            grupos.length > 1 ? h('h3', { class: 'grupo-titulo', text: nomeTema(g.tema) }) : null,
            h('div', { class: 'lista-escolha' }, doTema.map(function (p, k) {
              var marcada = escolhidas.indexOf(p.id) >= 0;
              var foco = escolhidas.length === 0 && primeiro;
              primeiro = false;
              return h('button', {
                class: 'item-escolha' + (marcada ? ' marcada' : cheia ? ' bloqueada' : ''),
                type: 'button', role: 'checkbox', 'aria-checked': String(marcada), 'data-id': p.id,
                'data-foco': foco,
                onclick: function () { alternarEscolha(p.id); }
              },
                h('span', { class: 'caixa', 'aria-hidden': 'true' }, marcada ? icone('certo') : String(k + 1)),
                h('span', { class: 'item-texto' },
                  h('span', { class: 'item-pergunta', text: p.texto }),
                  h('span', { class: 'item-resposta', text: 'Resposta: ' + LETRAS[p.correta] + ') ' + p.alternativas[p.correta] +
                    (mostrarNivel ? ' · ' + nivelInfo(p.nivel).nome : '') })
                )
              );
            }))
          );
        })
      );
    }

    var n = escolher ? escolhidas.length : limite;
    var resumo = total === 0 ? 'Nenhuma pergunta com essa escolha'
      : escolher
        ? (n === 0 ? 'Nenhuma pergunta marcada' : todas ? plural(n, 'pergunta marcada', 'perguntas marcadas') : n + ' de ' + limite + ' marcadas')
        : (todas ? 'Todas as ' + total + ' perguntas' : plural(limite, 'pergunta sorteada', 'perguntas sorteadas'));
    var partes = [];
    if (marcados.length) partes.push(juntarNomes(marcados.map(nomeTema)));
    if (niveisMarcados.length) partes.push(textoNiveisDaRodada());
    partes.push(total === 0 ? 'mude os temas ou o nível' : d.sortear ? 'em ordem misturada' : 'na ordem da lista');
    var detalhe = partes.join(' · ');

    return h('main', { class: 'tela tela-rodada' },
      cabecalho('Nova rodada', plural(cadastradas, 'pergunta cadastrada', 'perguntas cadastradas') +
        (nomeados >= 2 ? ' em ' + nomeados + ' temas' : ''), function () { mostrar('inicio'); }),
      blocoTemas,
      blocoNiveis,
      h('section', { class: 'bloco' },
        h('h2', { class: 'titulo-bloco', text: 'Quantas perguntas?' }),
        h('div', { class: 'fichas', role: 'radiogroup', 'aria-label': 'Quantas perguntas' },
          QUANTIDADES.map(function (q) { return ficha(String(q), q); }).concat([ficha('Todas · ' + total, 0)]))
      ),
      h('section', { class: 'bloco' },
        h('h2', { class: 'titulo-bloco', text: 'Como escolher as perguntas?' }),
        h('div', { class: 'modos', role: 'radiogroup', 'aria-label': 'Como escolher as perguntas' },
          cartaoModo('sortear', 'dado', 'Sortear', total === 0 ? 'Não há perguntas com essa escolha.' : todas ? 'Entram todas as ' + total + ' perguntas.' : 'O app sorteia ' + limite + ' perguntas. Elas não se repetem até saírem todas.'),
          cartaoModo('escolher', 'marcar', 'Eu escolho', 'Você marca na lista quais perguntas entram.')
        ),
        monte,
        h('div', { class: 'opcao-ordem' },
          interruptor('Misturar a ordem das perguntas', d.sortear, function (v) { d.sortear = v; salvarDados(); renderizarFocando('[data-interruptor="ordem"]'); }, 'ordem'))
      ),
      blocoLista,
      h('div', { class: 'barra-iniciar' },
        h('div', { class: 'resumo-rodada' },
          h('strong', { text: resumo }),
          h('span', { text: detalhe })),
        botao('Começar', 'btn-primario btn-grande', iniciarJogo, { icone: 'play', disabled: n === 0, 'data-foco': n > 0 })
      )
    );
  }

  // Escolhe o tema da rodada ("Todos" desmarca os temas). Tocar num tema deixa só ele marcado;
  // com "Escolher mais de um tema" ligado, cada toque liga ou desliga aquele tema.
  function alternarTemaRodada(tema, chave) {
    var r = estado.dados.rodada;
    var marcados = temasDaRodada();
    if (tema === null) marcados = [];
    else if (!r.variosTemas) marcados = [tema];
    else if (marcados.indexOf(tema) >= 0) marcados.splice(marcados.indexOf(tema), 1);
    else marcados.push(tema);
    r.temas = marcados;
    salvarDados();
    renderizarFocando('[data-tema-rodada="' + chave + '"]');
  }

  // Desligar "Escolher mais de um tema" deixa marcado só o último tema escolhido.
  function mudarVariosTemas(ligado) {
    var r = estado.dados.rodada;
    var marcados = temasDaRodada();
    r.variosTemas = ligado;
    if (!ligado && marcados.length > 1) {
      r.temas = marcados.slice(-1);
      aviso('Ficou só o tema ' + nomeTema(r.temas[0]));
    }
    salvarDados();
    renderizarFocando('[data-interruptor="varios-temas"]');
  }

  // Escolhe o nível da rodada ("Todos" desmarca). Tocar num nível deixa só ele marcado; com
  // "Escolher mais de um nível" ligado, cada toque liga ou desliga aquele nível (os três = "Todos").
  function alternarNivelRodada(nivel) {
    var r = estado.dados.rodada;
    var marcados = niveisDaRodada();
    if (nivel === null) marcados = [];
    else if (!r.variosNiveis) marcados = [nivel];
    else if (marcados.indexOf(nivel) >= 0) marcados.splice(marcados.indexOf(nivel), 1);
    else marcados.push(nivel);
    if (marcados.length === NIVEIS.length) marcados = [];
    r.niveis = marcados;
    salvarDados();
    renderizarFocando('[data-nivel-rodada="' + (nivel || 'todos') + '"]');
  }

  // Desligar "Escolher mais de um nível" deixa marcado só o último nível escolhido.
  // Em r.niveis, o nível marcado por último fica sempre no fim da lista.
  function mudarVariosNiveis(ligado) {
    var r = estado.dados.rodada;
    var marcados = r.niveis.filter(nivelValido);
    r.variosNiveis = ligado;
    if (!ligado && marcados.length > 1) {
      r.niveis = marcados.slice(-1);
      aviso('Ficou só o nível ' + nivelInfo(r.niveis[0]).nome);
    }
    salvarDados();
    renderizarFocando('[data-interruptor="varios-niveis"]');
  }

  function mudarQuantidade(valor) {
    var r = estado.dados.rodada;
    r.quantidade = valor;
    var limite = quantidadeEfetiva();
    var escolhidas = escolhidasDaRodada();
    if (escolhidas.length > limite) {
      var sobram = escolhidas.slice(limite);
      r.escolhidas = soExistentes(r.escolhidas).filter(function (id) { return sobram.indexOf(id) < 0; });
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
    var marcadas = soExistentes(r.escolhidas);
    var pos = marcadas.indexOf(id);
    if (pos >= 0) {
      marcadas.splice(pos, 1);
    } else if (escolhidasDaRodada().length >= quantidadeEfetiva()) {
      aviso('Já são ' + quantidadeEfetiva() + '. Desmarque uma para trocar.');
      return;
    } else {
      marcadas.push(id);
    }
    r.escolhidas = marcadas;
    salvarDados();
    renderizarFocando('[data-id="' + id + '"]');
  }

  function completarSorteando() {
    var r = estado.dados.rodada;
    var escolhidas = escolhidasDaRodada();
    var faltam = quantidadeEfetiva() - escolhidas.length;
    var resto = embaralharLista(perguntasDaRodada().filter(function (p) { return escolhidas.indexOf(p.id) < 0; }));
    var novas = resto.slice(0, Math.max(0, faltam)).map(function (p) { return p.id; });
    r.escolhidas = soExistentes(r.escolhidas).concat(novas);
    salvarDados();
    aviso(plural(novas.length, 'pergunta sorteada', 'perguntas sorteadas'));
    renderizar();
  }

  // Desmarca só as perguntas dos temas da rodada (as marcadas em outros temas continuam guardadas).
  function limparEscolha() {
    var ids = perguntasDaRodada().map(function (p) { return p.id; });
    var r = estado.dados.rodada;
    r.escolhidas = soExistentes(r.escolhidas).filter(function (id) { return ids.indexOf(id) < 0; });
    salvarDados();
    renderizar();
  }

  function recomecarSorteio() {
    var ids = perguntasDaRodada().map(function (p) { return p.id; });
    var r = estado.dados.rodada;
    r.usadas = soExistentes(r.usadas).filter(function (id) { return ids.indexOf(id) < 0; });
    salvarDados();
    aviso('Pronto: todas as perguntas podem sair de novo');
    renderizarFocando('[data-modo-rodada="sortear"]');
  }

  // Sorteio "sem repetir", como tirar cartas de um baralho: só sorteia entre as perguntas
  // que ainda não saíram. Quando faltam menos do que o necessário, entram as que faltam,
  // completa com as outras e começa um sorteio novo (só dos temas desta rodada).
  function sortearDoMonte(disponiveis, quantidade) {
    var r = estado.dados.rodada;
    var ids = disponiveis.map(function (p) { return p.id; });
    r.usadas = soExistentes(r.usadas);
    var naoSairam = embaralharLista(disponiveis.filter(function (p) { return r.usadas.indexOf(p.id) < 0; }));
    if (naoSairam.length >= quantidade) return naoSairam.slice(0, quantidade);
    var jaSairam = embaralharLista(disponiveis.filter(function (p) { return r.usadas.indexOf(p.id) >= 0; }));
    r.usadas = r.usadas.filter(function (id) { return ids.indexOf(id) < 0; });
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
    var disponiveis = perguntasDaRodada();
    if (!disponiveis.length) return;
    var limite = quantidadeEfetiva();
    var sorteio = false, lista;

    if (r.modo === 'escolher') {
      var ids = escolhidasDaRodada();
      lista = disponiveis.filter(function (p) { return ids.indexOf(p.id) >= 0; });
      if (!lista.length) { mostrar('rodada'); return; }
    } else if (limite >= disponiveis.length) {
      lista = disponiveis.slice();
    } else {
      lista = sortearDoMonte(disponiveis, limite);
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
    var original = { id: p.id, tema: p.tema || '', nivel: p.nivel || NIVEL_PADRAO, texto: p.texto, alternativas: p.alternativas.slice(), correta: p.correta };
    try {
      if (typeof window.embaralharAlternativas === 'function') {
        var r = window.embaralharAlternativas({ texto: p.texto, alternativas: p.alternativas.slice(), correta: p.correta });
        if (perguntaValida(r) && r.alternativas[r.correta] === p.alternativas[p.correta]) {
          return { id: p.id, tema: p.tema || '', nivel: p.nivel || NIVEL_PADRAO, texto: r.texto, alternativas: r.alternativas.slice(), correta: r.correta };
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
    var mostrarNivel = niveisEmUso();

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
      h('div', { class: 'enunciado-area' + animar },
        (p.tema || mostrarNivel) ? h('div', { class: 'etiquetas-pergunta' },
          p.tema ? h('span', { class: 'tema-pergunta', text: p.tema }) : null,
          mostrarNivel ? h('span', { class: 'tema-pergunta' }, marcaNivel(p.nivel), h('span', { class: 'vh', text: 'Nível ' }), nivelInfo(p.nivel).nome) : null
        ) : null,
        h('h1', { class: 'enunciado' + tamanho, text: p.texto })),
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

    // Acertos por tema: mostra onde a turma foi bem e o que vale revisar.
    var placar = Object.create(null), temasJogados = [];
    j.rodada.forEach(function (q, i) {
      var t = q.tema || '';
      if (!(t in placar)) { placar[t] = { acertos: 0, total: 0 }; temasJogados.push(t); }
      placar[t].total++;
      if (j.respostas[i] === q.correta) placar[t].acertos++;
    });
    var variosTemas = temasJogados.length > 1;
    var secaoTemas = variosTemas ? h('section', { class: 'por-tema', 'aria-label': 'Acertos por tema' },
      h('h2', { text: 'Por tema' }),
      temasJogados.sort(compararTemas).map(function (t) {
        var s = placar[t];
        return h('div', { class: 'linha-tema' },
          h('span', { class: 'linha-tema-nome', text: nomeTema(t) }),
          h('span', { class: 'barra-tema', 'aria-hidden': 'true' }, h('span', { style: 'width:' + Math.round(s.acertos * 100 / s.total) + '%' })),
          h('span', { class: 'linha-tema-num', text: s.acertos + ' de ' + s.total })
        );
      })
    ) : null;

    // Acertos por nível de dificuldade (aparece quando a rodada misturou níveis)
    var placarNivel = { facil: { acertos: 0, total: 0 }, medio: { acertos: 0, total: 0 }, dificil: { acertos: 0, total: 0 } };
    j.rodada.forEach(function (q, i) {
      var s = placarNivel[nivelValido(q.nivel) ? q.nivel : NIVEL_PADRAO];
      s.total++;
      if (j.respostas[i] === q.correta) s.acertos++;
    });
    var niveisJogados = NIVEIS.filter(function (n) { return placarNivel[n.id].total > 0; });
    var secaoNiveis = niveisJogados.length > 1 ? h('section', { class: 'por-tema', 'aria-label': 'Acertos por nível' },
      h('h2', { text: 'Por nível' }),
      niveisJogados.map(function (n) {
        var s = placarNivel[n.id];
        return h('div', { class: 'linha-tema' },
          h('span', { class: 'linha-tema-nome' }, marcaNivel(n.id), n.nome),
          h('span', { class: 'barra-tema', 'aria-hidden': 'true' }, h('span', { style: 'width:' + Math.round(s.acertos * 100 / s.total) + '%' })),
          h('span', { class: 'linha-tema-num', text: s.acertos + ' de ' + s.total })
        );
      })
    ) : null;

    var linhas = j.rodada.map(function (q, i) {
      var r = j.respostas[i];
      var acertou = r === q.correta;
      var marcou = LETRAS[r] + ') ' + q.alternativas[r];
      var prefixo = variosTemas && q.tema ? q.tema + ' · ' : '';
      return h('div', { class: 'linha-gabarito', tabindex: '0' },
        h('span', { class: 'gab-num ' + (acertou ? 'certo' : 'errado'), 'aria-label': acertou ? 'Certa' : 'Errada', text: String(i + 1) }),
        h('div', null,
          h('p', { class: 'gab-pergunta', text: q.texto }),
          h('p', { class: 'gab-resposta', text: prefixo + (acertou ? 'Você marcou ' + marcou : 'Você marcou ' + marcou + ' · Certa: ' + LETRAS[q.correta] + ') ' + q.alternativas[q.correta]) })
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
      secaoTemas,
      secaoNiveis,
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
    var temas = listarTemas(d.perguntas);
    var nomeados = temas.filter(function (t) { return t.tema; }).length;
    if (estado.filtroTema !== null && !temas.some(function (t) { return t.tema === estado.filtroTema; })) estado.filtroTema = null;
    var filtro = estado.filtroTema;
    var filtroNivel = estado.filtroNivel;
    var doTemaFiltrado = d.perguntas.filter(function (p) { return filtro === null || (p.tema || '') === filtro; });
    var contagemNiveis = contarNiveis(doTemaFiltrado);
    function passaNivel(p) { return filtroNivel === null || (p.nivel || NIVEL_PADRAO) === filtroNivel; }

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

    // Filtro: ver todas as perguntas ou só as de um tema
    function fichaFiltro(nome, valor, quantas, chave) {
      return h('button', {
        class: 'ficha ficha-tema', type: 'button', role: 'radio', 'aria-checked': String(filtro === valor), 'data-filtro': chave,
        onclick: function () { estado.filtroTema = valor; renderizarFocando('[data-filtro="' + chave + '"]'); }
      }, nome, h('span', { class: 'ficha-num', text: String(quantas) }));
    }
    var filtros = n > 0 && nomeados > 0
      ? h('div', { class: 'filtro-temas' },
          h('div', { class: 'fichas fichas-tema', role: 'radiogroup', 'aria-label': 'Mostrar as perguntas do tema' },
            [fichaFiltro('Todos', null, n, 'todos')].concat(temas.map(function (t, i) {
              return fichaFiltro(nomeTema(t.tema), t.tema, t.total, String(i));
            }))))
      : null;

    // Filtro por nível de dificuldade
    function fichaFiltroNivel(info) {
      var valor = info ? info.id : null;
      return h('button', {
        class: 'ficha ficha-tema', type: 'button', role: 'radio', 'aria-checked': String(filtroNivel === valor),
        'data-filtro-nivel': valor || 'todos',
        onclick: function () { estado.filtroNivel = valor; renderizarFocando('[data-filtro-nivel="' + (valor || 'todos') + '"]'); }
      },
        info ? marcaNivel(info.id) : null,
        info ? info.nome : 'Todos os níveis',
        h('span', { class: 'ficha-num', text: String(info ? contagemNiveis[info.id] : doTemaFiltrado.length) }));
    }
    var filtrosNivel = n > 0
      ? h('div', { class: 'filtro-niveis' },
          h('div', { class: 'fichas fichas-tema', role: 'radiogroup', 'aria-label': 'Mostrar as perguntas do nível' },
            [fichaFiltroNivel(null)].concat(NIVEIS.map(function (nv) { return fichaFiltroNivel(nv); }))))
      : null;

    var acoes = h('div', { class: 'acoes-lista' },
      botao(filtro ? 'Adicionar em ' + filtro : 'Adicionar pergunta', 'btn-primario', function () { abrirEditor(null, filtro || '', filtroNivel || NIVEL_PADRAO); }, { icone: 'mais', 'data-foco': true }),
      h('div', { class: 'acoes-arquivo' },
        botao('Importar', 'btn-secundario', escolherArquivo, { icone: 'importar', title: 'Trazer perguntas de um arquivo' }),
        botao('Exportar', 'btn-secundario', exportar, { icone: 'exportar', disabled: n === 0, title: 'Salvar as perguntas num arquivo' })
      )
    );

    var conteudo;
    if (n === 0) {
      conteudo = h('div', { class: 'vazio' },
        marcaBolinhas(-1),
        h('h2', { text: 'Ainda não há perguntas' }),
        h('p', { text: 'Toque em "Adicionar pergunta" para criar a primeira, ou importe um arquivo.' }));
    } else {
      // Número de cada pergunta dentro do tema (não muda com o filtro de nível)
      var numeroNoTema = [], contador = Object.create(null);
      d.perguntas.forEach(function (p, i) { var t = p.tema || ''; contador[t] = (contador[t] || 0) + 1; numeroNoTema[i] = contador[t]; });

      // Uma seção por tema, em ordem alfabética ("Sem tema" por último)
      var secoes = temas.filter(function (t) { return filtro === null || t.tema === filtro; }).map(function (t) {
        var indices = [];
        d.perguntas.forEach(function (p, i) { if ((p.tema || '') === t.tema && passaNivel(p)) indices.push(i); });
        if (!indices.length) return null;
        return h('section', { class: 'secao-tema', 'aria-label': nomeTema(t.tema) },
          h('div', { class: 'secao-tema-topo' },
            h('h2', null, h('span', { text: nomeTema(t.tema) }), h('span', { class: 'secao-tema-num', text: plural(indices.length, 'pergunta', 'perguntas') })),
            t.tema ? botao('Renomear', 'btn-texto', function () { renomearTema(t.tema); }, { icone: 'lapis', 'aria-label': 'Renomear o tema ' + t.tema }) : null
          ),
          h('div', { class: 'lista-perguntas' }, indices.map(function (indice) { return cartaoPergunta(d.perguntas[indice], indice, numeroNoTema[indice]); }))
        );
      }).filter(Boolean);
      conteudo = secoes.length
        ? h('div', { class: 'secoes-tema' }, secoes)
        : h('div', { class: 'vazio' },
            h('h2', { text: 'Nenhuma pergunta com esse filtro' }),
            h('p', { text: 'Escolha outro tema ou nível, ou adicione uma pergunta.' }));
    }

    return h('main', { class: 'tela tela-perguntas' },
      cabecalho('Minhas perguntas', n === 0 ? 'Nenhuma pergunta ainda' : plural(n, 'pergunta', 'perguntas') +
        (nomeados >= 2 ? ' em ' + nomeados + ' temas' : ''), function () { mostrar('inicio'); }),
      config,
      filtros,
      filtrosNivel,
      acoes,
      conteudo,
      h('div', { class: 'rodape-lista' },
        PACOTES.filter(function (pac) { return faltandoDoPacote(pac).length > 0; }).map(function (pac) {
          return botao('Adicionar as perguntas de ' + pac.nome, 'btn-texto', function () { adicionarPacote(pac); }, { icone: 'mais' });
        }),
        botao('Restaurar perguntas de exemplo', 'btn-texto', confirmarRestaurar))
    );
  }

  function cabecalho(titulo, subtitulo, aoVoltar) {
    return h('header', { class: 'cabecalho' },
      h('button', { class: 'icone-btn', type: 'button', 'aria-label': 'Voltar', title: 'Voltar', onclick: aoVoltar }, icone('voltar')),
      h('div', null, h('h1', { text: titulo }), subtitulo ? h('p', { text: subtitulo }) : null)
    );
  }

  // `indice` é a posição na lista completa; `numero` é a posição dentro do tema.
  function cartaoPergunta(p, indice, numero) {
    var nome = 'a pergunta ' + numero + (p.tema ? ' de ' + p.tema : '');
    return h('article', { class: 'cartao', 'data-indice': String(indice), onclick: function (e) { if (!e.target.closest('button')) abrirEditor(indice); } },
      h('div', { class: 'cartao-topo' },
        h('h3', null, h('span', { class: 'num', text: numero + '.' }), h('span', { text: p.texto })),
        h('span', { class: 'cartao-nivel', title: 'Nível de dificuldade' }, marcaNivel(p.nivel), nivelInfo(p.nivel).nome)
      ),
      h('ul', null, p.alternativas.map(function (a, k) {
        var certa = k === p.correta;
        return h('li', { class: certa ? 'correta' : null },
          h('span', { class: 'mini' + (certa ? ' certa' : ''), 'aria-hidden': 'true', text: LETRAS[k] }),
          h('span', null, a, certa ? h('span', { class: 'vh', text: ' (correta)' }) : null)
        );
      })),
      h('div', { class: 'cartao-acoes' },
        botao('Editar', 'btn-texto', function () { abrirEditor(indice); }, { icone: 'lapis', 'aria-label': 'Editar ' + nome }),
        botao('Excluir', 'btn-texto btn-perigo', function () { confirmarExclusao(indice); }, { icone: 'lixeira', 'aria-label': 'Excluir ' + nome })
      )
    );
  }

  function interruptor(rotulo, valor, aoMudar, chave) {
    var btn = h('button', { class: 'interruptor', type: 'button', role: 'switch', 'aria-checked': String(valor), 'data-interruptor': chave },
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
          estado.dados.pacotes = PACOTES.map(function (pac) { return pac.id; });
          salvarDados();
          renderizar();
          aviso('Perguntas de exemplo restauradas');
        } }
      ]
    });
  }

  function renomearTema(antigo) {
    var quantas = estado.dados.perguntas.filter(function (p) { return p.tema === antigo; }).length;
    var campo = h('input', { class: 'entrada', type: 'text', maxlength: '40', value: antigo, 'aria-label': 'Novo nome do tema', autocomplete: 'off' });

    function confirmar() {
      var novo = limparTema(campo.value);
      if (!novo || novo === antigo) return;
      // Se já existir um tema com esse nome, as perguntas passam para ele (os dois viram um só).
      var destino = novo;
      estado.dados.perguntas.forEach(function (p) {
        if (p.tema && p.tema !== antigo && chaveTema(p.tema) === chaveTema(novo)) destino = p.tema;
      });
      estado.dados.perguntas.forEach(function (p) { if (p.tema === antigo) p.tema = destino; });
      var r = estado.dados.rodada;
      r.temas = r.temas.map(function (t) { return t === antigo ? destino : t; })
        .filter(function (t, i, lista) { return lista.indexOf(t) === i; });
      if (estado.filtroTema === antigo) estado.filtroTema = destino;
      salvarDados();
      renderizar();
      aviso('Tema renomeado para "' + destino + '"');
    }

    campo.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); fecharModal(true); confirmar(); }
    });
    abrirModal({
      titulo: 'Renomear tema',
      texto: 'O novo nome vale para ' + (quantas === 1 ? 'a pergunta' : 'as ' + quantas + ' perguntas') + ' de "' + antigo + '".',
      conteudo: h('div', { class: 'campo' }, campo),
      botoes: [
        { texto: 'Cancelar', classe: 'btn-secundario' },
        { texto: 'Renomear', classe: 'btn-primario', acao: confirmar }
      ]
    });
    focar(campo, true);
    if (campo.select) campo.select();
  }

  // ---- Pacotes de perguntas (ex.: Copa do Mundo) ----

  // Perguntas do pacote que a pessoa ainda não tem (compara pelo texto).
  function faltandoDoPacote(pacote) {
    var textos = estado.dados.perguntas.map(function (p) { return p.texto; });
    return pacote.perguntas.filter(function (p) { return textos.indexOf(p.texto) < 0; });
  }

  function pacotesParaOferecer() {
    return PACOTES.filter(function (pac) {
      return estado.dados.pacotes.indexOf(pac.id) < 0 && faltandoDoPacote(pac).length > 0;
    });
  }

  function marcarPacoteVisto(pacote) {
    if (estado.dados.pacotes.indexOf(pacote.id) < 0) estado.dados.pacotes.push(pacote.id);
  }

  function adicionarPacote(pacote) {
    // Se o tema já existe com outra grafia ("ingles"), as novas entram nele, como no Importar.
    var novas = faltandoDoPacote(pacote).map(function (p) {
      var nova = normalizar(p);
      nova.tema = temaCanonico(nova.tema);
      return nova;
    });
    estado.dados.perguntas = estado.dados.perguntas.concat(novas);
    marcarPacoteVisto(pacote);
    salvarDados();
    renderizar();
    aviso(plural(novas.length, 'pergunta adicionada', 'perguntas adicionadas') + ' em ' + pacote.nome);
  }

  // "Agora não": o convite some, mas o pacote continua em Minhas perguntas.
  function dispensarPacote(pacote) {
    marcarPacoteVisto(pacote);
    salvarDados();
    renderizar();
    aviso('Tudo bem. As perguntas de ' + pacote.nome + ' ficam em Minhas perguntas, se quiser depois.');
  }

  // ---- Exportar / importar: levar as perguntas do computador para a TV (e vice-versa) ----

  function exportar() {
    var conteudo = JSON.stringify({
      app: 'quiz',
      versao: 1,
      titulo: estado.dados.titulo,
      perguntas: estado.dados.perguntas.map(function (p) {
        return { tema: p.tema, nivel: p.nivel, pergunta: p.texto, alternativas: p.alternativas, correta: p.correta };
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
      var p = { tema: it.tema, nivel: it.nivel, texto: typeof it.pergunta === 'string' ? it.pergunta : it.texto, alternativas: it.alternativas, correta: it.correta };
      if (perguntaValida(p)) validas.push(normalizar(p));
    });
    if (!validas.length) { aviso('Não encontrei perguntas válidas nesse arquivo.'); return; }

    var ignoradas = itens.length - validas.length;
    var titulo = !Array.isArray(dados) && typeof dados.titulo === 'string' && dados.titulo.trim() ? dados.titulo.trim() : null;
    var temasArquivo = listarTemas(validas).filter(function (t) { return t.tema; }).length;
    var resumo = 'Encontrei ' + plural(validas.length, 'pergunta', 'perguntas') +
      (temasArquivo >= 2 ? ' em ' + temasArquivo + ' temas' : '') + ' no arquivo' +
      (ignoradas ? ' (' + plural(ignoradas, 'ficou', 'ficaram') + ' de fora por estar incompleta)' : '') + '.';

    function concluir(substituir) {
      validas.forEach(function (p) { p.tema = temaCanonico(p.tema); });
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

  function abrirEditor(indice, temaPadrao, nivelPadrao) {
    var p = indice === null ? null : estado.dados.perguntas[indice];
    var e = {
      indice: indice,
      tema: p ? (p.tema || '') : (temaPadrao || ''),
      nivel: p ? (p.nivel || NIVEL_PADRAO) : (nivelValido(nivelPadrao) ? nivelPadrao : NIVEL_PADRAO),
      texto: p ? p.texto : '',
      alternativas: p ? p.alternativas.slice() : ['', '', '', ''],
      correta: p ? p.correta : null,
      erro: null,
      focoErro: null
    };
    e.original = JSON.stringify([e.tema, e.nivel, e.texto, e.alternativas, e.correta]);
    estado.editor = e;
    mostrar('editor');
  }

  function editorAlterado() {
    var e = estado.editor;
    return JSON.stringify([e.tema, e.nivel, e.texto, e.alternativas, e.correta]) !== e.original;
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

    // Tema: toque num tema que já existe ou escreva um novo
    var temasExistentes = listarTemas(estado.dados.perguntas).filter(function (t) { return t.tema; });
    var fichasTema = h('div', { class: 'fichas fichas-tema', role: 'radiogroup', 'aria-label': 'Temas que já existem' },
      temasExistentes.map(function (t, i) {
        return h('button', {
          class: 'ficha ficha-tema', type: 'button', role: 'radio', 'data-tema-editor': String(i),
          'aria-checked': String(chaveTema(t.tema) === chaveTema(e.tema)),
          onclick: function () { e.tema = t.tema; renderizarFocando('[data-tema-editor="' + i + '"]'); }
        }, t.tema);
      }));
    var campoTema = h('input', {
      id: 'campo-tema', class: 'entrada', type: 'text', maxlength: '40', value: e.tema, autocomplete: 'off',
      placeholder: temasExistentes.length ? 'Ou escreva um tema novo' : 'Ex.: Matemática',
      oninput: function (ev) {
        e.tema = ev.target.value;
        Array.prototype.forEach.call(fichasTema.children, function (b, i) {
          b.setAttribute('aria-checked', String(chaveTema(temasExistentes[i].tema) === chaveTema(e.tema)));
        });
      }
    });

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
          onclick: function () { e.correta = i; e.erro = null; renderizarFocando('[data-marcar="' + i + '"]'); }
        }, certa ? icone('certo') : l),
        h('input', {
          id: 'alt-' + i, class: 'entrada', type: 'text', maxlength: '120', value: e.alternativas[i],
          placeholder: 'Alternativa ' + l, 'aria-label': 'Texto da alternativa ' + l, autocomplete: 'off',
          oninput: function (ev) { e.alternativas[i] = ev.target.value; }
        }),
        certa ? h('span', { class: 'selo selo-certo', text: 'Correta' }) : null
      );
    });

    // Na edição, o número é a posição dentro do tema (como na lista)
    var subtitulo;
    if (nova) {
      subtitulo = 'Vai ser a pergunta ' + (estado.dados.perguntas.length + 1);
    } else {
      var atual = estado.dados.perguntas[e.indice], posicao = 0;
      for (var i = 0; i <= e.indice; i++) {
        if ((estado.dados.perguntas[i].tema || '') === (atual.tema || '')) posicao++;
      }
      subtitulo = nomeTema(atual.tema) + ' · pergunta ' + posicao;
    }

    return h('main', { class: 'tela tela-editor' },
      cabecalho(nova ? 'Nova pergunta' : 'Editar pergunta', subtitulo, sairDoEditor),
      h('div', { class: 'editor' },
        h('div', { class: 'campo' },
          h('label', { for: 'campo-tema', text: 'Tema' }),
          temasExistentes.length ? fichasTema : null,
          campoTema
        ),
        h('div', { class: 'campo' },
          h('p', { class: 'rotulo', id: 'rotulo-nivel', text: 'Nível de dificuldade' }),
          h('div', { class: 'fichas fichas-tema', role: 'radiogroup', 'aria-labelledby': 'rotulo-nivel' },
            NIVEIS.map(function (n) {
              return h('button', {
                class: 'ficha ficha-tema', type: 'button', role: 'radio', 'data-nivel-editor': n.id,
                'aria-checked': String(e.nivel === n.id),
                onclick: function () { e.nivel = n.id; renderizarFocando('[data-nivel-editor="' + n.id + '"]'); }
              }, marcaNivel(n.id), n.nome);
            }))
        ),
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

    var p = { id: e.indice === null ? novoId() : estado.dados.perguntas[e.indice].id, tema: temaCanonico(e.tema), nivel: nivelValido(e.nivel) ? e.nivel : NIVEL_PADRAO, texto: texto, alternativas: alts, correta: e.correta };
    if (e.indice === null) estado.dados.perguntas.push(p);
    else estado.dados.perguntas[e.indice] = p;
    salvarDados();

    if (continuar === true && e.indice === null) {
      aviso('Pergunta adicionada' + (p.tema ? ' em ' + p.tema : '') + '. Agora escreva a próxima.');
      abrirEditor(null, p.tema, p.nivel);
      window.scrollTo(0, 0);
      return;
    }

    // se a lista está mostrando outro tema, passa a mostrar o tema da pergunta salva
    if (estado.filtroTema !== null && estado.filtroTema !== p.tema) estado.filtroTema = p.tema;
    if (estado.filtroNivel !== null && estado.filtroNivel !== p.nivel) estado.filtroNivel = p.nivel;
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
