
console.log("Olá Mundo");

let nome = "Danilo";
let idade = 35;
let peso = 125.9;
let sabe = true;
let filhos = 5;

console.log("O nome do meu companheiro é Danilo");


function somarNumeros() {
    let soma = 0;
    let continuar = true;


    while(continuar) {

        let numero = parseFloat(prompt("Digitie um número (ou digite '0' para continuar)"));

        if(isNaN(numero)){

            alert("Poe favor digite um número valido");

        }else{

            soma += numero;

        }
        continuar =  confirm(" Deseja adicionar mais números?");

    };
    alert("A soma dos números é: " +soma);

};


somarNumeros();