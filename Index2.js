var vermelho_escuro = "#600000";
var amarelo_escuro = "#606000";
var green_escuro = "#006000";

var vermelho = "#FF0000";
var amarelo = "#FFFF00";
var green = "#00FF00";

window.onload = function() {
    this.document.getElementById("luz_vermelho").style.backgroundColor = vermelho_escuro;
    this.document.getElementById("luz_amarela").style.backgroundColor = amarelo_escuro;
    this.document.getElementById("luz_green").style.backgroundColor = green_escuro;
    this.document.getElementById("luz_vermelho2").style.backgroundColor = vermelho_escuro;
    this.document.getElementById("luz_green2").style.backgroundColor = green_escuro;
}

function ligar_vermelho() {
    desligar_tudo();
    this.document.getElementById("luz_vermelho").style.backgroundColor = vermelho;
    this.document.getElementById("luz_green2").style.backgroundColor = green;
}

function ligar_amarelo() {
    desligar_tudo();
    this.document.getElementById("luz_amarela").style.backgroundColor = amarelo;
    this.document.getElementById("luz_vermelho2").style.backgroundColor = vermelho;
}

function ligar_verde() {
    desligar_tudo();
    this.document.getElementById("luz_green").style.backgroundColor = green;
    this.document.getElementById("luz_vermelho2").style.backgroundColor = vermelho;
}

function desligar_tudo() {
    this.document.getElementById("luz_vermelho").style.backgroundColor = vermelho_escuro;
    this.document.getElementById("luz_amarela").style.backgroundColor = amarelo_escuro;
    this.document.getElementById("luz_green").style.backgroundColor = green_escuro;
    this.document.getElementById("luz_vermelho2").style.backgroundColor = vermelho_escuro;
    this.document.getElementById("luz_green2").style.backgroundColor = green_escuro;
}

async function ligar_normal() {
    // Sequência: verde -> (1s) -> amarelo -> (1s) -> vermelho
    desligar_tudo();
    ligar_verde();
    // espera 1 segundo
    await new Promise(resolve => setTimeout(resolve, 1000));

    // trocar para amarelo
    ligar_amarelo();
    await new Promise(resolve => setTimeout(resolve, 1000));

    // finalmente vermelho
    ligar_vermelho();
}
