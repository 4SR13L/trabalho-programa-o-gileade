var naipes = ["spades", "hearts", "diamonds", "clubs"];
var valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
var simbolos = { spades: "♠", hearts: "♥", diamonds: "♦", clubs: "♣" };

// pasta onde ficam as imagens das cartas ("" quer dizer a mesma pasta do index.html)
var pastaImagens = "";

var baralho = [];
var jogador = [];
var banca = [];
var jogando = false;

// cria as 52 cartas e embaralha
function criarBaralho() {
  baralho = [];
  for (var i = 0; i < naipes.length; i++) {
    for (var j = 0; j < valores.length; j++) {
      baralho.push({ valor: valores[j], naipe: naipes[i] });
    }
  }
  baralho.sort(function () {
    return Math.random() - 0.5;
  });
}

// soma os pontos de uma mão (o Ás vale 11 ou 1)
function somar(mao) {
  var total = 0;
  var ases = 0;
  for (var i = 0; i < mao.length; i++) {
    var valor = mao[i].valor;
    if (valor == "A") {
      total = total + 11;
      ases++;
    } else if (valor == "J" || valor == "Q" || valor == "K") {
      total = total + 10;
    } else {
      total = total + Number(valor);
    }
  }
  while (total > 21 && ases > 0) {
    total = total - 10;
    ases--;
  }
  return total;
}

// monta o HTML de uma carta
function desenharCarta(carta) {
  var html = '<div class="carta">';
  html += "<span>" + carta.valor + simbolos[carta.naipe] + "</span>";
  if (carta.valor == "J" || carta.valor == "Q" || carta.valor == "K") {
    // as figuras usam as imagens da pasta cartas
    // exemplo: spades-k.png
    var arquivo = pastaImagens + carta.naipe + "-" + carta.valor.toLowerCase() + ".png";
    html += '<img src="' + arquivo + '" alt="">';
  } else {
    html += '<span class="simbolo">' + simbolos[carta.naipe] + "</span>";
  }
  html += "</div>";
  return html;
}

// atualiza a tela
function mostrar(mensagem) {
  var htmlBanca = "";
  for (var i = 0; i < banca.length; i++) {
    if (jogando && i == 1) {
      // a segunda carta da banca fica virada durante o jogo
      htmlBanca += '<img class="carta-verso" src="' + pastaImagens + 'card-back.png" alt="Carta virada">';
    } else {
      htmlBanca += desenharCarta(banca[i]);
    }
  }

  var htmlJogador = "";
  for (var i = 0; i < jogador.length; i++) {
    htmlJogador += desenharCarta(jogador[i]);
  }

  document.getElementById("mao-banca").innerHTML = htmlBanca;
  document.getElementById("mao-jogador").innerHTML = htmlJogador;

  if (jogando) {
    document.getElementById("titulo-banca").innerHTML = "Banca";
  } else {
    document.getElementById("titulo-banca").innerHTML = "Banca: " + somar(banca);
  }
  document.getElementById("titulo-jogador").innerHTML = "Você: " + somar(jogador);
  document.getElementById("mensagem").innerHTML = mensagem;

  document.getElementById("btn-pedir").disabled = !jogando;
  document.getElementById("btn-parar").disabled = !jogando;
}

function novoJogo() {
  criarBaralho();
  jogador = [baralho.pop(), baralho.pop()];
  banca = [baralho.pop(), baralho.pop()];
  jogando = true;

  if (somar(jogador) == 21) {
    parar();
  } else {
    mostrar("Sua vez.");
  }
}

function pedirCarta() {
  jogador.push(baralho.pop());

  if (somar(jogador) > 21) {
    jogando = false;
    mostrar("Você estourou! A banca ganhou.");
  } else if (somar(jogador) == 21) {
    parar();
  } else {
    mostrar("Sua vez.");
  }
}

// a banca compra até ter 17 ou mais e depois compara os pontos
function parar() {
  while (somar(banca) < 17) {
    banca.push(baralho.pop());
  }
  jogando = false;

  var pontosJogador = somar(jogador);
  var pontosBanca = somar(banca);

  if (pontosBanca > 21) {
    mostrar("A banca estourou! Você ganhou.");
  } else if (pontosJogador > pontosBanca) {
    mostrar("Você ganhou!");
  } else if (pontosJogador < pontosBanca) {
    mostrar("A banca ganhou.");
  } else {
    mostrar("Empate.");
  }
}

document.getElementById("btn-novo").onclick = novoJogo;
document.getElementById("btn-pedir").onclick = pedirCarta;
document.getElementById("btn-parar").onclick = parar;
