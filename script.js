// ---- 1. Modo escuro ----
function alterarModo() {
  document.body.classList.toggle("escuro");

  var btn = document.getElementById("btnModo");
  if (document.body.classList.contains("escuro")) {
    btn.textContent = "☀️ Modo Claro";
  } else {
    btn.textContent = "🌙 Modo Escuro";
  }
}


// ---- 2. Mostrar tabela certa (switch) ----
function mostrarTabela(opcao, botaoClicado) {

  // Esconder todas as tabelas
  document.getElementById("tabela-custos").style.display = "none";
  document.getElementById("tabela-seguranca").style.display = "none";
  document.getElementById("tabela-suporte").style.display = "none";

  // Mostrar a tabela certa com switch
  switch (opcao) {
    case "custos":
      document.getElementById("tabela-custos").style.display = "block";
      break;
    case "seguranca":
      document.getElementById("tabela-seguranca").style.display = "block";
      break;
    case "suporte":
      document.getElementById("tabela-suporte").style.display = "block";
      break;
  }

  // Atualizar o botão ativo ?
  var todosBotoes = botaoClicado.parentElement.querySelectorAll("button");
  for (var i = 0; i < todosBotoes.length; i++) {
    todosBotoes[i].classList.remove("ativo");
  }
  botaoClicado.classList.add("ativo");
}


// ---- 3. Mostrar conteúdo do WordPress (switch) ----
function mostrarInfoWP(opcao, botaoClicado) {

  // Esconder todos os conteúdos
  document.getElementById("wp-historia").style.display = "none";
  document.getElementById("wp-comunidade").style.display = "none";
  document.getElementById("wp-importancia").style.display = "none";
  document.getElementById("wp-proscontras").style.display = "none";

  // Mostrar o certo com switch
  switch (opcao) {
    case "historia":
      document.getElementById("wp-historia").style.display = "block";
      break;
    case "comunidade":
      document.getElementById("wp-comunidade").style.display = "block";
      break;
    case "importancia":
      document.getElementById("wp-importancia").style.display = "block";
      break;
    case "proscontras":
      document.getElementById("wp-proscontras").style.display = "block";
      break;
  }

  // Atualizar o botão ativo
  var todosBotoes = botaoClicado.parentElement.querySelectorAll("button");
  for (var i = 0; i < todosBotoes.length; i++) {
    todosBotoes[i].classList.remove("ativo");
  }
  botaoClicado.classList.add("ativo");
}


// ---- 4. Modal ----
var infoSoftware = {
  linux: {
    titulo: " Linux",
    texto: "O Linux é um sistema operativo de código aberto criado por Linus Torvalds em 1991. Hoje está presente em mais de 96% dos servidores web do mundo e é a base do Android. A sua licença é a GPL v2."
  },
  firefox: {
    titulo: " Mozilla Firefox",
    texto: "O Firefox é um navegador web gratuito e de código aberto da Mozilla Foundation (desde 2002). Foi criado para ser uma alternativa centrada na privacidade do utilizador. Usa a Mozilla Public License."
  },
  libreoffice: {
    titulo: " LibreOffice",
    texto: "O LibreOffice é uma suite de escritório completa e gratuita criada pela The Document Foundation em 2010. Inclui processador de texto, folha de cálculo, apresentações e muito mais. É compatível com ficheiros do Microsoft Office."
  }
};

function abrirModal(software) {
  var info = infoSoftware[software];
  document.getElementById("modal-titulo").textContent = info.titulo;
  document.getElementById("modal-texto").textContent = info.texto;
  document.getElementById("overlay").classList.add("aberto");
}

function fecharModal() {
  document.getElementById("overlay").classList.remove("aberto");
}

// Fechar modal com a tecla Escape
document.addEventListener("keydown", function(evento) {
  if (evento.key === "Escape") {
    fecharModal();
  }
});


// ---- 5. Lista de factos dinâmica ----
var factos = [
  "O WordPress alimenta 43% de todos os websites do mundo.",
  "O Linux está presente em mais de 96% dos servidores web.",
  "O Firefox tem mais de 200 milhões de utilizadores ativos.",
  "O LibreOffice é usado por mais de 200 milhões de pessoas.",
  "A Wikipédia funciona com software de código aberto chamado MediaWiki.",
  "O governo francês migrou mais de 500 000 computadores para Linux."
];

var factoAtual = 0;

function adicionarFacto() {
  if (factoAtual >= factos.length) {
    alert("Já viste todos os factos!");
    return;
  }

  // Criar um novo elemento <li> e adicioná-lo à lista
  var lista = document.getElementById("lista-factos");
  var novoItem = document.createElement("li");
  novoItem.textContent = " " + factos[factoAtual];
  lista.appendChild(novoItem);

  factoAtual++;

  // Quando já não há mais factos, desativar o botão AQUI
  if (factoAtual >= factos.length) {
    var btn = document.getElementById("btnAdicionarFacto");
    btn.textContent = " √ Todos os factos vistos!";
    btn.disabled = true;
    btn.style.backgroundColor = "#999";
  }
}


// ---- 6. Quiz ----
function verificarQuiz() {
  var acertos = 0;
  var total = 4;
  var perguntas = ["p1", "p2", "p3", "p4"];

  // Verificar cada pergunta
  for (var i = 0; i < perguntas.length; i++) {
    var selecionado = document.querySelector('input[name="' + perguntas[i] + '"]:checked');
    if (selecionado != null && selecionado.value === "certa") {
      acertos++;
    }
  }

  // Mostrar resultado com condição if/else
  var divResultado = document.getElementById("resultado-quiz");
  divResultado.style.display = "block";

  if (acertos === total) {
    divResultado.style.color = "#27ae60";
    divResultado.textContent = " Parabéns! Acertaste todas as " + total + " perguntas!";
  } else if (acertos >= 2) {
    divResultado.style.color = "#e67e22";
    divResultado.textContent = " Bom resultado! Acertaste " + acertos + " de " + total + " perguntas.";
  } else {
    divResultado.style.color = "#e74c3c";
    divResultado.textContent = " Acertaste " + acertos + " de " + total + ". Estuda mais um pouco!";
  }
}