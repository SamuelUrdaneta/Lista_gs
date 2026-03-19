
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


