function ordenasao() {
let numeros = [];

for (let i = 0; i < 4; i++){
    numeros.push(Number(prompt("Digite um número: ")));
}
numeros.sort((a,b) => b - a );

alert.log("Ordem descrecente de números: " + numeros);



}