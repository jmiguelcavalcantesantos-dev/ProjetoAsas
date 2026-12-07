const prompt = require('prompt-sync')();


console.log("Olá, seja bem vindo ao Projeto Asas, qual passagem você deseja comprar? \n Destino                Classe do voo        Adulto           Criança \n Norte(Nacional)        Econômica            R$2500           R$2400 \n Norte(Nacional)        Executiva            R$3500           R$3400 \n Sul(Nacional)          Econômica            R$2200           R$2200")

let NorteNCECAD    = 2500;
let NorteNCECKid   = 2400;
let NorteNCVIPAD   = 3500;
let NorteNCVIPKid  = 3400;
let SUlNCECAD      = 2200;
let SUlNCECKid     = 2200; 
let SUlNCEXAD      = 3400; 
let SUlNCEXKid     = 3400;           
let AsiaECAD       = 4600;
let AsiaECKid      = 4600; 
let AsiaEXAD       = 5000;
let AsiaEXKid      = 5000; 
let EuropaECAD     = 5800;                                
let EuropaECKid    = 5800;                    
let EuropaEXAD     = 6300;
let EuropaEXKid    = 6300;
let AfricaECAD     = 4200;
let AfricaECKid    = 4200;
let AfricaEXAD     = 5900;
let AfricaEXKid    = 5900;
let passagem       = "";

let encerrar = "";

do {

    let adultos = Number(prompt("Quantos adultos participarão da viagem?"));
    let criancas = Number(prompt("Quantas crianças participarão da viagem?"));

    console.log("\nEscolha o destino:");
    console.log("1 - Norte (Nacional)");
    console.log("2 - Sul (Nacional)");
    console.log("3 - Ásia");
    console.log("4 - Europa");
    console.log("5 - África");

    let destino = Number(prompt("Digite o número do destino:"));

    console.log("\nEscolha a classe do voo:");
    console.log("1 - Econômica");
    console.log("2 - Executiva");

    let classe = Number(prompt("Digite o número da classe:"));

    let valorAdulto = 0;
    let valorCrianca = 0;

    if (destino == 1 && classe == 1) {
        passagem = "Norte (Nacional) - Econômica";
        valorAdulto = NorteNCECAD;
        valorCrianca = NorteNCECKid;

    } else if (destino == 1 && classe == 2) {
        passagem = "Norte (Nacional) - Executiva";
        valorAdulto = NorteNCVIPAD * 1.20;
        valorCrianca = NorteNCVIPKid * 1.10;

    } else if (destino == 2 && classe == 1) {
        passagem = "Sul (Nacional) - Econômica";
        valorAdulto = SUlNCECAD;
        valorCrianca = SUlNCECKid;

    } else if (destino == 2 && classe == 2) {
        passagem = "Sul (Nacional) - Executiva";
        valorAdulto = SUlNCEXAD;
        valorCrianca = SUlNCEXKid;

    } else if (destino == 3 && classe == 1) {
        passagem = "Ásia - Econômica";
        valorAdulto = AsiaECAD;
        valorCrianca = AsiaECKid;

    } else if (destino == 3 && classe == 2) {
        passagem = "Ásia - Executiva";
        valorAdulto = AsiaEXAD;
        valorCrianca = AsiaEXKid;

    } else if (destino == 4 && classe == 1) {
        passagem = "Europa - Econômica";
        valorAdulto = EuropaECAD;
        valorCrianca = EuropaECKid;

    } else if (destino == 4 && classe == 2) {
        passagem = "Europa - Executiva";
        valorAdulto = EuropaEXAD;
        valorCrianca = EuropaEXKid;

    } else if (destino == 5 && classe == 1) {
        passagem = "África - Econômica";
        valorAdulto = AfricaECAD;
        valorCrianca = AfricaECKid;

    } else if (destino == 5 && classe == 2) {
        passagem = "África - Executiva";
        valorAdulto = AfricaEXAD;
        valorCrianca = AfricaEXKid;

    } else {
        console.log("Opção inválida!");
    }

    if (valorAdulto > 0) {

        let totalAdultos = adultos * valorAdulto;
        let totalCriancas = criancas * valorCrianca;
        let totalViagem = totalAdultos + totalCriancas;

        console.log("\n========== RESUMO DA COTAÇÃO ==========");
        console.log("Quantidade de adultos: " + adultos);
        console.log("Quantidade de crianças: " + criancas);
        console.log("Destino e classe: " + passagem);
        console.log("Valor total dos adultos: R$ " + totalAdultos.toFixed(2));
        console.log("Valor total das crianças: R$ " + totalCriancas.toFixed(2));
        console.log("Valor total da viagem: R$ " + totalViagem.toFixed(2));
        console.log("=======================================");
    }

    encerrar = prompt("\nDeseja encerrar o programa? Digite sim para sair:").toLowerCase();

} while (encerrar != "sim");

console.log("Obrigado por utilizar o Projeto Asas!");