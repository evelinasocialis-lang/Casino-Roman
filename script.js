// Variáveis principais do jogo
let numeroSorteado = Math.floor(Math.random() * 10) + 1; // Número secreto entre 1 e 10
let saldo = 0;
let tentativas = 0;

// Função para carregar saldo ao clicar nas notas
function carregarSaldo(valor) {
saldo = saldo + valor;
document.getElementById("texto-saldo").innerText = saldo.toFixed(2);
document.getElementById("area-mensagem").innerText = "Carregaste " + valor + "€ no teu saldo!";
}

// Função para somar valor ao campo da aposta clicando nas notas
function adicionarValorAposta(valor) {
let inputAposta = document.getElementById("valor-aposta");
let valorAtual = Number(inputAposta.value);
inputAposta.value = valorAtual + valor;
}

// Função para limpar o valor da aposta
function limparValorAposta() {
document.getElementById("valor-aposta").value = 0;
}

// Função principal executada quando se clica em "APOSTAR AGORA"
function jogar() {
let nomeJogador = document.getElementById("nome-jogador").value;
let numeroEscolhido = Number(document.getElementById("numero-aposta").value);
let valorAposta = Number(document.getElementById("valor-aposta").value);
let comDicas = document.getElementById("usar-dicas").checked;
let caixaMensagem = document.getElementById("area-mensagem");
let corpoPagina = document.getElementById("corpo-pagina");

//  Validações de inputs e saldo
if (nomeJogador === "") {
alert("Por favor, escreve o teu nome antes de jogar!");
return;
}

if (numeroEscolhido < 1 || numeroEscolhido > 10 || isNaN(numeroEscolhido)) {
alert("Escolhe um número válido entre 1 e 10!");
return;
}

if (saldo <= 0) {
alert("Não tens saldo! Carrega o teu saldo clicando nas notas.");
return;
}

if (valorAposta <= 0 || isNaN(valorAposta)) {
alert("O valor da aposta tem de ser maior que 0€!");
return;
}

if (valorAposta > saldo) {
alert("Não podes apostar um valor superior ao teu saldo atual!");
return;
}

// Aumenta o número de tentativas
tentativas = tentativas + 1;
document.getElementById("texto-tentativas").innerText = tentativas;

let resultadoTexto = "";

//  Verificar se acertou ou falhou (if / else)
if (numeroEscolhido === numeroSorteado) {
// ACERTOU!
corpoPagina.style.backgroundColor = "#1e7e34"; // Fundo muda para verde

// Calcular o ganho (desconto de 10% se usar dicas)
let ganho = 0;
if (comDicas === true) {
ganho = valorAposta * 0.90; // Desconto de 10% no ganho
} else {
ganho = valorAposta; // Ganho total (100%)
}

saldo = saldo + ganho;
document.getElementById("texto-saldo").innerText = saldo.toFixed(2);

resultadoTexto = "ACERTOU! (+" + ganho.toFixed(2) + "€)";
caixaMensagem.innerText = "🎉 FIM DE JOGO! Parabéns " + nomeJogador + ", acertaste no número " + numeroSorteado + "!";

// Bloquear todos os inputs e o botão de apostar
document.getElementById("nome-jogador").disabled = true;
document.getElementById("numero-aposta").disabled = true;
document.getElementById("valor-aposta").disabled = true;
document.getElementById("usar-dicas").disabled = true;
document.getElementById("btn-apostar").disabled = true;

// Emitir o cheque com o nome e a quantia final
document.getElementById("cheque-nome").innerText = nomeJogador;
document.getElementById("cheque-valor").innerText = saldo.toFixed(2) + " €";
document.getElementById("cheque-premio").style.display = "block";

} else {
// FALHOU!
corpoPagina.style.backgroundColor = "#991b1b"; // Fundo muda para vermelho

saldo = saldo - valorAposta;
document.getElementById("texto-saldo").innerText = saldo.toFixed(2);

// Verificar se o jogador ativou as dicas/pistas
if (comDicas === true) {
if (numeroSorteado > numeroEscolhido) {
resultadoTexto = "Falhou! Pista: O número secreto é MAIOR.";
} else {
resultadoTexto = "Falhou! Pista: O número secreto é MENOR.";
}
} else {
resultadoTexto = "Falhou! (Sem dicas ativadas)";
}

caixaMensagem.innerText = "❌ Falhaste a aposta! " + resultadoTexto;
}

//  Registar a jogada na tabela (History Log)
let tabela = document.getElementById("tabela-historico");
let novaLinha = "<tr>" +
"<td>" + tentativas + "ª</td>" +
"<td>" + numeroEscolhido + "</td>" +
"<td>" + valorAposta.toFixed(2) + " €</td>" +
"<td>" + resultadoTexto + "</td>" +
"</tr>";

tabela.innerHTML = tabela.innerHTML + novaLinha;
}

// Função extra para reiniciar o jogo se o utilizador quiser jogar de novo
function reiniciarJogo() {
location.reload();
}